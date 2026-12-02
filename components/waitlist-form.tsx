"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { waitlistConsentText } from "@/lib/waitlist";

const inputClass =
  "w-full rounded-[3px] border border-[#d6dfdc] bg-[#fbfbfa] px-2.5 py-1.5 text-xs leading-4 text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]";

export function WaitlistForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [notificationWarning, setNotificationWarning] = useState("");
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    sending.current = true;
    setPending(true);
    setError("");
    setNotificationWarning("");

    try {
      const response = await fetch("/api/interesselijst", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fields.get("firstName"),
          lastName: fields.get("lastName"),
          email: fields.get("email"),
          phone: fields.get("phone"),
          consent: fields.get("consent") === "on",
          website: fields.get("website"),
        }),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        setError(typeof result === "object" && result !== null &&
          "message" in result && typeof result.message === "string"
          ? result.message : "Uw aanmelding kon niet worden verwerkt. Probeer het opnieuw.");
        return;
      }
      if (typeof result !== "object" || result === null ||
          !("success" in result) || result.success !== true ||
          !("message" in result) || typeof result.message !== "string") {
        setError("Uw aanmelding kon niet worden bevestigd. Probeer het later opnieuw.");
        return;
      }
      setSuccess(result.message);
      setNotificationWarning(
        "notificationWarning" in result && typeof result.notificationWarning === "string"
          ? result.notificationWarning
          : "notificationStatus" in result && result.notificationStatus !== "queued"
            ? "Uw aanmelding is opgeslagen, maar niet beide e-mails zijn door de mailserver bevestigd."
            : "",
      );
      form.reset();
    } catch {
      setError("Uw aanmelding kon niet worden bevestigd. Controleer uw verbinding en probeer opnieuw.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  if (success) {
    return (
      <div role="status" className="rounded-md border border-[#dce5e1] bg-white p-5 text-[#203a57]">
        <h2 className="font-serif text-xl font-medium text-[#102746]">U staat op de interesselijst.</h2>
        <p className="mt-2 text-xs leading-5">{success}</p>
        {notificationWarning && (
          <p role="alert" className="mt-3 text-xs leading-5 text-[#9b3a31]">{notificationWarning}</p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      aria-busy={pending}
      className="w-full rounded-md border border-[#dce5e1] bg-white p-4 sm:px-[18px] sm:pt-[18px] sm:pb-4"
    >
      <div className="mb-3">
        <h2 className="font-serif text-[1.35rem] font-medium leading-tight text-[#102746]">
          Uw gegevens
        </h2>
        <p className="mt-0 text-[0.68rem] leading-4 text-[#52657a]">
          Vul uw gegevens in om op de interesselijst te worden geplaatst.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="waitlist-first-name" className="mb-1 block text-[0.68rem] text-[#344a64]">
            Voornaam <span aria-hidden="true" className="text-[#b6493d]">*</span>
          </label>
          <input
            id="waitlist-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            maxLength={80}
            className={inputClass}
            placeholder="Uw voornaam"
          />
        </div>
        <div>
          <label htmlFor="waitlist-last-name" className="mb-1 block text-[0.68rem] text-[#344a64]">
            Achternaam <span aria-hidden="true" className="text-[#b6493d]">*</span>
          </label>
          <input
            id="waitlist-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            maxLength={80}
            className={inputClass}
            placeholder="Uw achternaam"
          />
        </div>
      </div>

      <div className="mt-3 space-y-3">
        <div>
          <label htmlFor="waitlist-email" className="mb-1 block text-[0.68rem] text-[#344a64]">
            E-mailadres <span aria-hidden="true" className="text-[#b6493d]">*</span>
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className={inputClass}
            placeholder="uw@emailadres.nl"
          />
        </div>
        <div>
          <label htmlFor="waitlist-phone" className="mb-1 block text-[0.68rem] text-[#344a64]">
            Telefoonnummer (optioneel)
          </label>
          <input
            id="waitlist-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            className={inputClass}
            placeholder="06 123 45 678"
          />
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="waitlist-website">Laat dit veld leeg</label>
        <input id="waitlist-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor="waitlist-consent" className="mt-3 flex items-start gap-2.5 text-[0.68rem] leading-4 text-[#52657a]">
        <input
          id="waitlist-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#5b9990] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a]"
        />
        <span>{waitlistConsentText}</span>
      </label>
      <p className="mt-2 text-[0.65rem] leading-4 text-[#718095]">
        <Link href="/privacyverklaring" className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]">
          Lees de privacyverklaring.
        </Link>
      </p>

      {error && <p role="alert" className="mt-3 text-xs text-[#9b3a31]">{error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-3 inline-flex w-full items-center justify-center rounded-[3px] bg-[#00866f] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#087361] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Bezig met aanmelden..." : "Plaats op interesselijst"}
      </button>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-[0.62rem] leading-4 text-[#718095]">
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-3 w-3 shrink-0"
        >
          <rect x="4" y="9" width="12" height="9" rx="1.5" />
          <path d="M6.5 9V6a3.5 3.5 0 0 1 7 0v3" />
        </svg>
        Uw gegevens zijn veilig en worden vertrouwelijk behandeld.
      </p>
    </form>
  );
}
