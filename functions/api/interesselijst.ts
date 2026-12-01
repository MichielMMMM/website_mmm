import type { D1Database } from "@cloudflare/workers-types";
import nodemailer from "nodemailer";
import net from "node:net";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { validateWaitlistInput, waitlistConsentText, waitlistConsentVersion } from "../../lib/waitlist";

type Environment = {
  AGREEMENTS_DB?: D1Database;
  SMTP_INFO_PASSWORD?: string;
};

const notificationSender = "info@makemoremoney.nl";
const notificationRecipient = "michiel2@mijs.nl";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendWaitlistEmails(
  env: Environment,
  email: string,
  fullName: string,
  phone: string | null,
) {
  if (!env.SMTP_INFO_PASSWORD) return "not_configured";
  const transport = nodemailer.createTransport({
    host: "smtp.hostnet.nl",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: notificationSender, pass: env.SMTP_INFO_PASSWORD },
    tls: { servername: "smtp.hostnet.nl", minVersion: "TLSv1.2", rejectUnauthorized: true },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    logger: false,
    debug: false,
    disableFileAccess: true,
    disableUrlAccess: true,
    getSocket(_options: SMTPTransport.Options, callback: (error: Error | null, options?: { connection: net.Socket }) => void) {
      const socket = net.createConnection({ host: "smtp.hostnet.nl", port: 587 });
      const fail = (error: Error) => {
        socket.removeListener("connect", connected);
        socket.destroy();
        callback(error);
      };
      const timedOut = () => fail(new Error("SMTP connection timeout"));
      const connected = () => {
        socket.removeListener("error", fail);
        socket.removeListener("timeout", timedOut);
        socket.setTimeout(0);
        callback(null, { connection: socket });
      };
      socket.once("error", fail);
      socket.once("timeout", timedOut);
      socket.once("connect", connected);
      socket.setTimeout(10000);
    },
  });

  const customerText = [
    `Geachte ${fullName},`,
    "Bedankt voor uw aanmelding voor de Premie Collector Signaaldienst AEX.",
    "Uw aanmelding is ontvangen. We laten u per e-mail weten zodra de inschrijving beschikbaar is.",
    "Met vriendelijke groet,",
    "Double Digit Strategies",
  ].join("\n\n");
  const ownerText = [
    "Nieuwe aanmelding Premie Collector Signaaldienst AEX",
    `Naam: ${fullName}`,
    `E-mailadres: ${email}`,
    `Telefoonnummer: ${phone ?? "Niet opgegeven"}`,
  ].join("\n");

  try {
    await transport.sendMail({
      to: email,
      from: { name: "Double Digit Strategies", address: notificationSender },
      subject: "Bevestiging aanmelding Premie Collector Signaaldienst AEX",
      text: customerText,
      html: customerText.split("\n\n").map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`).join("\n"),
    });
    await transport.sendMail({
      to: notificationRecipient,
      from: { name: "Double Digit Strategies", address: notificationSender },
      subject: "Nieuwe aanmelding Premie Collector Signaaldienst AEX",
      text: ownerText,
      html: ownerText.split("\n").map((line) => `<p>${escapeHtml(line)}</p>`).join("\n"),
    });
    return "queued";
  } catch {
    console.error("waitlist_email_failed");
    return "failed";
  }
}

function json(body: object, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

async function readPayload(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("empty_body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 4096) {
      await reader.cancel();
      throw new Error("body_too_large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

export async function onRequest({ request, env }: { request: Request; env: Environment }) {
  if (request.method !== "POST") {
    const response = json({ message: "Gebruik POST om u aan te melden." }, 405);
    response.headers.set("Allow", "POST");
    return response;
  }
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return json({ message: "Verzend het formulier vanaf de Double Digit Strategies-website." }, 403);
  }
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
    return json({ message: "Ongeldig formulierformaat." }, 415);
  }
  if (Number(request.headers.get("Content-Length")) > 4096) {
    return json({ message: "De inzending is te groot." }, 413);
  }
  let payload: unknown;
  try {
    payload = await readPayload(request);
  } catch (error) {
    if (error instanceof Error && error.message === "body_too_large") {
      return json({ message: "De inzending is te groot." }, 413);
    }
    return json({ message: "De formuliergegevens konden niet worden gelezen. Controleer uw invoer." }, 400);
  }

  const validation = validateWaitlistInput(payload);
  if (!validation.valid) return json({ message: validation.message }, 400);
  if (!env.AGREEMENTS_DB) {
    console.error("waitlist_registration_unavailable");
    return json({ message: "Aanmelden is tijdelijk niet beschikbaar. Probeer het later opnieuw." }, 503);
  }

  const id = crypto.randomUUID();
  const submittedAt = new Date().toISOString();
  try {
    const result = await env.AGREEMENTS_DB.prepare(`
      INSERT INTO waitlist_signups (
        id, full_name, first_name, last_name, email, phone,
        consent_text, consent_version, consented_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        full_name = excluded.full_name,
        first_name = excluded.first_name,
        last_name = excluded.last_name,
        phone = excluded.phone,
        consent_text = excluded.consent_text,
        consent_version = excluded.consent_version,
        consented_at = excluded.consented_at,
        updated_at = excluded.updated_at
    `).bind(
      id,
      validation.data.fullName,
      validation.data.firstName,
      validation.data.lastName,
      validation.data.email,
      validation.data.phone,
      waitlistConsentText,
      waitlistConsentVersion,
      submittedAt,
      submittedAt,
      submittedAt,
    ).run();
    if (!result.success || result.meta.changes < 1) {
      console.error("waitlist_insert_not_confirmed");
      return json({ message: "Uw aanmelding kon niet worden bevestigd. Probeer het later opnieuw." }, 503);
    }
  } catch {
    console.error("waitlist_insert_failed");
    return json({ message: "Uw aanmelding kon niet worden opgeslagen. Probeer het later opnieuw." }, 503);
  }

  const notificationStatus = await sendWaitlistEmails(
    env,
    validation.data.email,
    validation.data.fullName,
    validation.data.phone,
  );
  const notificationWarning = notificationStatus === "queued"
    ? undefined
    : "Uw aanmelding is opgeslagen, maar de bevestigingsmail kon niet worden verzonden.";
  return json({
    success: true,
    message: "Bedankt, u staat op de interesselijst. We sturen u bericht zodra de inschrijving voor de Premie Collector Signaaldienst AEX opent.",
    notificationStatus,
    notificationWarning,
  }, 201);
}
