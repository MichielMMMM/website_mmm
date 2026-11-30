export const waitlistConsentVersion = "interesselijst-v3";
export const waitlistConsentText =
  "Ik geef Double Digit Strategies toestemming mijn gegevens te verwerken voor mijn aanmelding op de interesselijst en mij per e-mail te informeren zodra Premie Collector – Signaaldienst beschikbaar is. Ik kan mij op ieder moment afmelden via info@doubledigitstrategies.nl.";

export const optionsExperience = [
  { value: "none", label: "Geen" },
  { value: "some", label: "Een beetje" },
  { value: "a_lot", label: "Veel" },
] as const;

export const investmentAmounts = [
  { value: "under_10000", label: "Minder dan € 10.000" },
  { value: "10000_to_25000", label: "€ 10.000 tot € 25.000" },
  { value: "over_25000", label: "Meer dan € 25.000" },
] as const;

export const investmentGoals = [
  { value: "supplementary_pension", label: "Aanvullend pensioen" },
  { value: "additional_income", label: "Extra inkomen" },
  { value: "wealth_growth", label: "Vermogensgroei" },
] as const;

type OptionValue<T extends readonly { value: string }[]> = T[number]["value"];

function isOptionValue<const T extends readonly { value: string }[]>(
  value: unknown,
  options: T,
): value is OptionValue<T> {
  return typeof value === "string" && options.some((option) => option.value === value);
}

export type WaitlistInput = {
  fullName: string;
  email: string;
  optionsExperience: OptionValue<typeof optionsExperience>;
  investmentAmount: OptionValue<typeof investmentAmounts>;
  investmentGoal: OptionValue<typeof investmentGoals>;
};

export type WaitlistValidation =
  | { valid: true; data: WaitlistInput }
  | { valid: false; message: string };

export function validateWaitlistInput(input: unknown): WaitlistValidation {
  if (typeof input !== "object" || input === null || Array.isArray(input) ||
      !("fullName" in input) || typeof input.fullName !== "string" ||
      !("email" in input) || typeof input.email !== "string" ||
      !("optionsExperience" in input) || !isOptionValue(input.optionsExperience, optionsExperience) ||
      !("investmentAmount" in input) || !isOptionValue(input.investmentAmount, investmentAmounts) ||
      !("investmentGoal" in input) || !isOptionValue(input.investmentGoal, investmentGoals) ||
      !("consent" in input) || input.consent !== true) {
    return { valid: false, message: "Vul alle verplichte velden in en geef toestemming voor e-mail." };
  }

  if ("website" in input && typeof input.website !== "string") {
    return { valid: false, message: "Controleer de formuliergegevens." };
  }
  if ("website" in input && input.website !== "") {
    return { valid: false, message: "Controleer de formuliergegevens." };
  }

  const fullName = input.fullName.trim().replace(/\s+/g, " ");
  const email = input.email.trim().toLowerCase();
  if (input.fullName.length > 200 || fullName.length < 2 ||
      /[\u0000-\u001f\u007f]/.test(input.fullName)) {
    return { valid: false, message: "Vul uw naam in (maximaal 200 tekens)." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, message: "Vul een geldig e-mailadres in." };
  }

  return {
    valid: true,
    data: {
      fullName,
      email,
      optionsExperience: input.optionsExperience,
      investmentAmount: input.investmentAmount,
      investmentGoal: input.investmentGoal,
    },
  };
}
