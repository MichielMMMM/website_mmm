import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import ts from "typescript";

const root = process.cwd();
const compileModule = (source, replacements = []) => {
  let compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext },
  }).outputText;
  for (const [from, to] of replacements) compiled = compiled.replace(from, to);
  return import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
};

const waitlistSource = await readFile(path.join(root, "lib", "waitlist.ts"), "utf8");
const waitlistUrl = `data:text/javascript;base64,${Buffer.from(ts.transpileModule(waitlistSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText).toString("base64")}`;
const { validateWaitlistInput, waitlistConsentText } = await import(waitlistUrl);
const handlerSource = await readFile(path.join(root, "functions", "api", "interesselijst.ts"), "utf8");
const smtpState = { options: [], messages: [], outcomes: [] };
globalThis.__waitlistSmtpState = smtpState;
const { onRequest } = await compileModule(handlerSource, [
  ['"../../lib/waitlist"', JSON.stringify(waitlistUrl)],
  ['"nodemailer"', JSON.stringify(`data:text/javascript;base64,${Buffer.from(`
    export default {
      createTransport(options) {
        const state = globalThis.__waitlistSmtpState;
        state.options.push(options);
        return {
          async sendMail(message) {
            state.messages.push(message);
            const outcome = state.outcomes.shift();
            if (outcome instanceof Error) throw outcome;
            return outcome ?? { accepted: [message.to], rejected: [] };
          },
          close() {},
        };
      },
    };
  `).toString("base64")}`)],
  ['"node:net"', JSON.stringify(`data:text/javascript;base64,${Buffer.from("export default { createConnection() { throw new Error('net stub used'); } };").toString("base64")}`)],
]);

function resetSmtpState(outcomes = []) {
  smtpState.options = [];
  smtpState.messages = [];
  smtpState.outcomes = [...outcomes];
}

const origin = "https://example.test";
const validInput = {
  firstName: "  Noor ",
  lastName: " Voorbeeld ",
  email: " NOOR@EXAMPLE.TEST ",
  phone: " 06 123 45 678 ",
  consent: true,
  website: "",
};

function makeRequest(body, options = {}) {
  const headers = new Headers({
    Origin: origin,
    "Content-Type": "application/json",
    ...options.headers,
  });
  return new Request(`${origin}/api/wachtlijst`, {
    method: options.method ?? "POST",
    headers,
    ...(body === undefined ? {} : { body: typeof body === "string" ? body : JSON.stringify(body) }),
  });
}

function makeDatabase() {
  const database = new DatabaseSync(":memory:");
  return {
    database,
    env: {
      AGREEMENTS_DB: {
        prepare(sql) {
          return {
            bind(...values) {
              return {
                async run() {
                  const result = database.prepare(sql).run(...values);
                  return { success: true, meta: { changes: Number(result.changes) } };
                },
              };
            },
          };
        },
      },
    },
  };
}

test("waitlist validation normalizes name and email and requires explicit consent", () => {
  assert.deepEqual(validateWaitlistInput(validInput), {
    valid: true,
    data: {
      firstName: "Noor",
      lastName: "Voorbeeld",
      fullName: "Noor Voorbeeld",
      email: "noor@example.test",
      phone: "06 123 45 678",
    },
  });
  assert.equal(validateWaitlistInput({ ...validInput, phone: "" }).data.phone, null);
  assert.equal(validateWaitlistInput({ ...validInput, phone: undefined }).valid, false);
  assert.equal(validateWaitlistInput(Object.fromEntries(
    Object.entries(validInput).filter(([key]) => key !== "phone"),
  )).valid, true);

  for (const input of [
    null,
    { ...validInput, consent: false },
    { ...validInput, firstName: " " },
    { ...validInput, lastName: "" },
    { ...validInput, firstName: "a".repeat(81) },
    { ...validInput, email: "not-an-email" },
    { ...validInput, phone: "abc" },
    { ...validInput, phone: "0".repeat(41) },
    { ...validInput, website: "spam" },
  ]) {
    assert.equal(validateWaitlistInput(input).valid, false);
  }
});

test("waitlist endpoint rejects disallowed methods, origins, content types, and oversized payloads", async () => {
  const env = {};
  const methodResponse = await onRequest({ request: makeRequest(undefined, { method: "GET" }), env });
  assert.equal(methodResponse.status, 405);
  assert.equal(methodResponse.headers.get("Allow"), "POST");

  assert.equal((await onRequest({
    request: makeRequest(validInput, { headers: { Origin: "https://attacker.test" } }),
    env,
  })).status, 403);
  assert.equal((await onRequest({
    request: makeRequest(validInput, { headers: { "Content-Type": "text/plain" } }),
    env,
  })).status, 415);

  const oversized = await onRequest({ request: makeRequest("x".repeat(4097)), env });
  assert.equal(oversized.status, 413);
});

test("waitlist endpoint requires valid input and an available database", async (context) => {
  context.mock.method(console, "error", () => {});

  const unavailable = await onRequest({ request: makeRequest(validInput), env: {} });
  assert.equal(unavailable.status, 503);
  assert.equal(unavailable.headers.get("Cache-Control"), "no-store");

  const { database, env } = makeDatabase();
  context.after(() => database.close());
  database.exec(await readFile(path.join(root, "migrations", "0009_waitlist_signups.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0010_interesselijst_voorkeuren.sql"), "utf8"));

  const invalid = await onRequest({
    request: makeRequest({ ...validInput, consent: false }),
    env,
  });
  assert.equal(invalid.status, 400);
  assert.equal(database.prepare("SELECT count(*) AS count FROM waitlist_signups").get().count, 0);
});

test("interest-list migration preserves registrations already stored", async (context) => {
  const { database } = makeDatabase();
  context.after(() => database.close());
  database.exec(await readFile(path.join(root, "migrations", "0009_waitlist_signups.sql"), "utf8"));
  database.prepare(`
    INSERT INTO waitlist_signups (
      id, full_name, email, consent_text, consent_version, consented_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run("existing", "Noor Voorbeeld", "noor@example.test", "existing consent", "waitlist-v1", "2026-01-01", "2026-01-01", "2026-01-01");

  database.exec(await readFile(path.join(root, "migrations", "0010_interesselijst_voorkeuren.sql"), "utf8"));
  database.prepare(`
    UPDATE waitlist_signups
    SET options_experience = 'some',
        investment_amount = '10000_to_25000',
        investment_goal = 'supplementary_pension'
    WHERE id = ?
  `).run("existing");
  database.exec(await readFile(path.join(root, "migrations", "0011_interesselijst_contactgegevens.sql"), "utf8"));
  const existing = database.prepare(`
    SELECT full_name, email, options_experience, investment_amount, investment_goal,
           first_name, last_name, phone
    FROM waitlist_signups WHERE id = ?
  `).get("existing");
  assert.deepEqual({ ...existing }, {
    full_name: "Noor Voorbeeld",
    email: "noor@example.test",
    options_experience: "some",
    investment_amount: "10000_to_25000",
    investment_goal: "supplementary_pension",
    first_name: null,
    last_name: null,
    phone: null,
  });
});

test("waitlist endpoint stores registrations and upserts repeat email addresses", async (context) => {
  const { database, env } = makeDatabase();
  context.after(() => database.close());
  database.exec(await readFile(path.join(root, "migrations", "0009_waitlist_signups.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0010_interesselijst_voorkeuren.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0011_interesselijst_contactgegevens.sql"), "utf8"));

  const first = await onRequest({ request: makeRequest(validInput), env });
  assert.equal(first.status, 201);
  const firstResult = await first.json();
  assert.equal(firstResult.success, true);
  assert.equal(firstResult.notificationStatus, "not_configured");
  assert.match(firstResult.notificationWarning, /niet beide e-mails/);
  assert.equal(smtpState.messages.length, 0);

  const second = await onRequest({
    request: makeRequest({
      ...validInput,
      firstName: "Noor",
      lastName: "Bijgewerkt",
      phone: "+31 6 12345678",
    }),
    env,
  });
  assert.equal(second.status, 201);

  const rows = database.prepare("SELECT * FROM waitlist_signups").all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].full_name, "Noor Bijgewerkt");
  assert.equal(rows[0].first_name, "Noor");
  assert.equal(rows[0].last_name, "Bijgewerkt");
  assert.equal(rows[0].email, "noor@example.test");
  assert.equal(rows[0].phone, "+31 6 12345678");
  assert.equal(rows[0].options_experience, null);
  assert.equal(rows[0].investment_amount, null);
  assert.equal(rows[0].investment_goal, null);
  assert.equal(rows[0].consent_text, waitlistConsentText);
  assert.equal(rows[0].consent_version, "interesselijst-v4");
  assert.ok(Number.isFinite(Date.parse(rows[0].consented_at)));
});

test("waitlist endpoint sends both emails and checks that SMTP accepted each recipient", async (context) => {
  const { database, env } = makeDatabase();
  context.after(() => database.close());
  database.exec(await readFile(path.join(root, "migrations", "0009_waitlist_signups.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0010_interesselijst_voorkeuren.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0011_interesselijst_contactgegevens.sql"), "utf8"));
  env.SMTP_DDS_PASSWORD = "test-password";
  resetSmtpState();

  const response = await onRequest({ request: makeRequest(validInput), env });
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.notificationStatus, "queued");
  assert.equal(result.notificationWarning, undefined);
  assert.deepEqual(smtpState.messages.map(({ to }) => to), [
    "noor@example.test",
    "michiel2@mijs.nl",
  ]);
  assert.equal(smtpState.options[0].host, "smtp.hostnet.nl");
  assert.equal(smtpState.options[0].auth.user, "info@doubledigitstrategies.nl");
});

test("waitlist endpoint reports rejected recipients while still attempting both emails", async (context) => {
  context.mock.method(console, "error", () => {});
  const { database, env } = makeDatabase();
  context.after(() => database.close());
  database.exec(await readFile(path.join(root, "migrations", "0009_waitlist_signups.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0010_interesselijst_voorkeuren.sql"), "utf8"));
  database.exec(await readFile(path.join(root, "migrations", "0011_interesselijst_contactgegevens.sql"), "utf8"));
  env.SMTP_DDS_PASSWORD = "test-password";
  resetSmtpState([
    { accepted: ["noor@example.test"], rejected: [] },
    { accepted: [], rejected: ["michiel2@mijs.nl"] },
  ]);

  const response = await onRequest({ request: makeRequest(validInput), env });
  const result = await response.json();

  assert.equal(response.status, 201);
  assert.equal(result.success, true);
  assert.equal(result.notificationStatus, "failed");
  assert.match(result.notificationWarning, /niet beide e-mails/);
  assert.equal(smtpState.messages.length, 2);
});

test("waitlist endpoint reports database write failures without claiming success", async (context) => {
  context.mock.method(console, "error", () => {});
  const env = {
    AGREEMENTS_DB: {
      prepare() {
        return { bind: () => ({ run: async () => { throw new Error("storage unavailable"); } }) };
      },
    },
  };

  const response = await onRequest({ request: makeRequest(validInput), env });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).success, undefined);
});
