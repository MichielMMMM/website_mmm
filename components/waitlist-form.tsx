"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import {
  investmentAmounts,
  investmentGoals,
  optionsExperience,
  waitlistConsentText,
} from "@/lib/waitlist";

const inputClass =
  "w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]";
const selectClass =
  "w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none focus-visible:ring-2 focus-visible:ring-[#5b9990]";

export function WaitlistForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    sending.current = true;
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/interesselijst", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fields.get("fullName"),
          email: fields.get("email"),
          optionsExperience: fields.get("optionsExperience"),
          investmentAmount: fields.get("investmentAmount"),
          investmentGoal: fields.get("investmentGoal"),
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
      <div role="status" className="rounded-lg border border-[#8cb7a7] bg-white p-6 text-[#203a57]">
        <h3 className="font-serif text-2xl font-medium text-[#102746]">Bedankt voor uw aanmelding.</h3>
        <p className="mt-3 text-sm leading-6">{success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} aria-busy={pending} className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-name" className="mb-2 block text-sm font-medium text-[#344a64]">Naam</label>
          <input
            id="waitlist-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={200}
            className={inputClass}
            placeholder="Uw naam"
          />
        </div>
        <div>
          <label htmlFor="waitlist-email" className="mb-2 block text-sm font-medium text-[#344a64]">E-mailadres</label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className={inputClass}
            placeholder="naam@voorbeeld.nl"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-options-experience" className="mb-2 block text-sm font-medium text-[#344a64]">
            Hoeveel ervaring heeft u met opties?
          </label>
          <select
            id="waitlist-options-experience"
            name="optionsExperience"
            required
            defaultValue=""
            className={selectClass}
          >
            <option value="" disabled>Kies een optie</option>
            {optionsExperience.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="waitlist-investment-amount" className="mb-2 block text-sm font-medium text-[#344a64]">
            Welk bedrag zou u ongeveer willen inzetten?
          </label>
          <select
            id="waitlist-investment-amount"
            name="investmentAmount"
            required
            defaultValue=""
            className={selectClass}
          >
            <option value="" disabled>Kies een bedrag</option>
            {investmentAmounts.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="waitlist-investment-goal" className="mb-2 block text-sm font-medium text-[#344a64]">
            Wat is uw belangrijkste doel?
          </label>
          <select
            id="waitlist-investment-goal"
            name="investmentGoal"
            required
            defaultValue=""
            className={selectClass}
          >
            <option value="" disabled>Kies uw doel</option>
            {investmentGoals.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="waitlist-website">Laat dit veld leeg</label>
        <input id="waitlist-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor="waitlist-consent" className="mt-5 flex items-start gap-3 text-sm leading-6 text-[#52657a]">
        <input
          id="waitlist-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#5b9990] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a]"
        />
        <span>{waitlistConsentText}</span>
      </label>
      <p className="mt-2 text-xs leading-5 text-[#718095]">
        <Link href="/privacyverklaring" className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]">
          Lees de privacyverklaring.
        </Link>
      </p>

      {error && <p role="alert" className="mt-4 text-sm text-[#9b3a31]">{error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a] disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Aanmelden..." : "Zet mij op de interesselijst"}
      </button>
    </form>
  );
}
