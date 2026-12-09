export type ContactFormFields = {
  voornaam: string;
  familienaam: string;
  email: string;
  telefoon: string;
  straat: string;
  postcode: string;
  gemeente: string;
  geboortedatum: string;
  bericht: string;
  toestemming: boolean;
};

export type FieldErrors = Partial<
  Record<keyof ContactFormFields | "toestemming", string>
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTCODE_RE = /^\d{4}$/;

/**
 * Belgisch of internationaal telefoonnummer.
 * Aanvaard: +32…, 0032…, 0… (BE), of + gevolgd door landnummer.
 */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;

  const digits = value.replace(/[\s()./-]/g, "");

  if (/^0\d{8,9}$/.test(digits)) return true;
  if (/^(\+|00)32\d{8,9}$/.test(digits)) return true;
  if (/^\+[1-9]\d{7,14}$/.test(digits)) return true;

  return false;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isValidBelgianPostcode(postcode: string): boolean {
  return POSTCODE_RE.test(postcode.trim());
}

/** Leeftijd in hele jaren op referentiedatum (default: vandaag). */
export function getAgeYears(
  birthDateIso: string,
  today = new Date(),
): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDateIso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const birth = new Date(year, month - 1, day);

  if (
    birth.getFullYear() !== year ||
    birth.getMonth() !== month - 1 ||
    birth.getDate() !== day
  ) {
    return null;
  }

  const ref = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (birth > ref) return null;

  let age = ref.getFullYear() - birth.getFullYear();
  const m = ref.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < birth.getDate())) age -= 1;
  return age;
}

export function validateBirthDate(
  birthDateIso: string,
  today = new Date(),
): string | undefined {
  if (!birthDateIso.trim()) return "Geboortedatum is verplicht.";

  const age = getAgeYears(birthDateIso, today);
  if (age === null) {
    return "Vul een geldige geboortedatum in (niet in de toekomst).";
  }
  if (age < 12) return "Je moet minstens 12 jaar zijn.";
  if (age > 110) return "Vul een geldige geboortedatum in.";
  return undefined;
}

function required(value: string, label: string): string | undefined {
  if (!value.trim()) return `${label} is verplicht.`;
  return undefined;
}

export function validateContactFields(
  data: ContactFormFields,
  today = new Date(),
): { ok: true } | { ok: false; errors: FieldErrors; message: string } {
  const errors: FieldErrors = {};

  const voornaamErr = required(data.voornaam, "Voornaam");
  if (voornaamErr) errors.voornaam = voornaamErr;
  else if (data.voornaam.trim().length > 80)
    errors.voornaam = "Voornaam is te lang.";

  const familienaamErr = required(data.familienaam, "Familienaam");
  if (familienaamErr) errors.familienaam = familienaamErr;
  else if (data.familienaam.trim().length > 80)
    errors.familienaam = "Familienaam is te lang.";

  const emailErr = required(data.email, "E-mail");
  if (emailErr) errors.email = emailErr;
  else if (!isValidEmail(data.email))
    errors.email = "Vul een geldig e-mailadres in.";
  else if (data.email.trim().length > 120)
    errors.email = "E-mailadres is te lang.";

  const telefoonErr = required(data.telefoon, "Telefoonnummer");
  if (telefoonErr) errors.telefoon = telefoonErr;
  else if (!isValidPhone(data.telefoon))
    errors.telefoon =
      "Vul een geldig Belgisch of internationaal telefoonnummer in.";

  const straatErr = required(data.straat, "Straat en huisnummer");
  if (straatErr) errors.straat = straatErr;
  else if (data.straat.trim().length > 120)
    errors.straat = "Straat en huisnummer is te lang.";

  const postcodeErr = required(data.postcode, "Postcode");
  if (postcodeErr) errors.postcode = postcodeErr;
  else if (!isValidBelgianPostcode(data.postcode))
    errors.postcode = "Vul een geldige Belgische postcode in (4 cijfers).";

  const gemeenteErr = required(data.gemeente, "Gemeente");
  if (gemeenteErr) errors.gemeente = gemeenteErr;
  else if (data.gemeente.trim().length > 80)
    errors.gemeente = "Gemeente is te lang.";

  const birthErr = validateBirthDate(data.geboortedatum, today);
  if (birthErr) errors.geboortedatum = birthErr;

  const berichtErr = required(data.bericht, "Bericht");
  if (berichtErr) errors.bericht = berichtErr;
  else if (data.bericht.trim().length > 5000)
    errors.bericht = "Bericht is te lang.";

  if (!data.toestemming) {
    errors.toestemming =
      "Je moet toestemming geven om een afspraak aan te vragen.";
  }

  const keys = Object.keys(errors);
  if (keys.length > 0) {
    return {
      ok: false,
      errors,
      message: "Controleer de gemarkeerde velden.",
    };
  }

  return { ok: true };
}
