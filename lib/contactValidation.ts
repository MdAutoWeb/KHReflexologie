export type ContactFormFields = {
  voornaam: string;
  familienaam: string;
  email: string;
  telefoon: string;
  gemeente: string;
  bericht: string;
};

export type FieldErrors = Partial<Record<keyof ContactFormFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Belgisch of internationaal telefoonnummer.
 * Aanvaard: +32…, 0032…, 0… (BE), of + gevolgd door landnummer.
 */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;

  const digits = value.replace(/[\s()./-]/g, "");

  // Belgisch nationaal: 0 + 8–9 cijfers (vast of gsm)
  if (/^0\d{8,9}$/.test(digits)) return true;

  // Belgisch internationaal: +32 of 0032 + 8–9 cijfers (zonder leading 0)
  if (/^(\+|00)32\d{8,9}$/.test(digits)) return true;

  // Overig internationaal: + en 8–15 cijfers totaal (E.164)
  if (/^\+[1-9]\d{7,14}$/.test(digits)) return true;

  return false;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

function required(value: string, label: string): string | undefined {
  if (!value.trim()) return `${label} is verplicht.`;
  return undefined;
}

export function validateContactFields(
  data: ContactFormFields,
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

  const gemeenteErr = required(data.gemeente, "Gemeente");
  if (gemeenteErr) errors.gemeente = gemeenteErr;
  else if (data.gemeente.trim().length > 80)
    errors.gemeente = "Gemeente is te lang.";

  const berichtErr = required(data.bericht, "Bericht");
  if (berichtErr) errors.bericht = berichtErr;
  else if (data.bericht.trim().length > 5000)
    errors.bericht = "Bericht is te lang.";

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
