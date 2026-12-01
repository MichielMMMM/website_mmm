export const waitlistConsentVersion = "interesselijst-v4";
export const waitlistConsentText =
  "Ik geef Double Digit Strategies toestemming mijn gegevens te verwerken voor mijn aanmelding op de interesselijst en om mij te informeren zodra de Premie Collector Signaaldienst AEX beschikbaar is.";

export type WaitlistInput = {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string | null;
};

export type WaitlistValidation =
  | { valid: true; data: WaitlistInput }
  | { valid: false; message: string };

export function validateWaitlistInput(input: unknown): WaitlistValidation {
  if (typeof input !== "object" || input === null || Array.isArray(input) ||
      !("firstName" in input) || typeof input.firstName !== "string" ||
      !("lastName" in input) || typeof input.lastName !== "string" ||
      !("email" in input) || typeof input.email !== "string" ||
      !("consent" in input) || input.consent !== true) {
    return { valid: false, message: "Vul uw naam en e-mailadres in en geef toestemming." };
  }

  const phoneValue = "phone" in input ? input.phone : "";
  if (typeof phoneValue !== "string" ||
      ("website" in input && typeof input.website !== "string")) {
    return { valid: false, message: "Controleer de formuliergegevens." };
  }
  if ("website" in input && input.website !== "") {
    return { valid: false, message: "Controleer de formuliergegevens." };
  }

  const firstName = input.firstName.trim().replace(/\s+/g, " ");
  const lastName = input.lastName.trim().replace(/\s+/g, " ");
  const fullName = `${firstName} ${lastName}`;
  const email = input.email.trim().toLowerCase();
  const phone = phoneValue.trim();

  if (input.firstName.length > 80 || firstName.length < 1 ||
      /[\u0000-\u001f\u007f]/.test(input.firstName) ||
      input.lastName.length > 80 || lastName.length < 1 ||
      /[\u0000-\u001f\u007f]/.test(input.lastName)) {
    return { valid: false, message: "Vul uw voor- en achternaam in (maximaal 80 tekens per veld)." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, message: "Vul een geldig e-mailadres in." };
  }
  if (phone && (phone.length > 40 || !/^\+?[0-9 ()\-.]{5,40}$/.test(phone) ||
      phone.replace(/[^0-9]/g, "").length < 5)) {
    return { valid: false, message: "Vul een geldig telefoonnummer in." };
  }

  return {
    valid: true,
    data: {
      firstName,
      lastName,
      fullName,
      email,
      phone: phone || null,
    },
  };
}
