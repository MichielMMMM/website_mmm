import type { D1Database } from "@cloudflare/workers-types";
import { validateWaitlistInput, waitlistConsentText, waitlistConsentVersion } from "../../lib/waitlist";

type Environment = {
  AGREEMENTS_DB?: D1Database;
};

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
        id, full_name, email, options_experience, investment_amount, investment_goal,
        consent_text, consent_version, consented_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(email) DO UPDATE SET
        full_name = excluded.full_name,
        options_experience = excluded.options_experience,
        investment_amount = excluded.investment_amount,
        investment_goal = excluded.investment_goal,
        consent_text = excluded.consent_text,
        consent_version = excluded.consent_version,
        consented_at = excluded.consented_at,
        updated_at = excluded.updated_at
    `).bind(
      id,
      validation.data.fullName,
      validation.data.email,
      validation.data.optionsExperience,
      validation.data.investmentAmount,
      validation.data.investmentGoal,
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

  return json({
    success: true,
    message: "Bedankt, u staat op de interesselijst. We sturen u bericht zodra de Signaaldienst beschikbaar is.",
  }, 201);
}
