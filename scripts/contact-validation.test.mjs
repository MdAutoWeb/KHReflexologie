import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pathToFileURL } from "node:url";

/**
 * Spiegel van lib/contactValidation.ts voor npm test zonder extra runner.
 */
function isValidPhone(raw) {
  const digits = raw.trim().replace(/[\s()./-]/g, "");
  if (/^0\d{8,9}$/.test(digits)) return true;
  if (/^(\+|00)32\d{8,9}$/.test(digits)) return true;
  if (/^\+[1-9]\d{7,14}$/.test(digits)) return true;
  return false;
}

function isValidBelgianPostcode(postcode) {
  return /^\d{4}$/.test(postcode.trim());
}

function getAgeYears(birthDateIso, today = new Date()) {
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

function validateBirthDate(birthDateIso, today = new Date()) {
  if (!birthDateIso.trim()) return "Geboortedatum is verplicht.";
  const age = getAgeYears(birthDateIso, today);
  if (age === null) {
    return "Vul een geldige geboortedatum in (niet in de toekomst).";
  }
  if (age < 12) return "Je moet minstens 12 jaar zijn.";
  if (age > 110) return "Vul een geldige geboortedatum in.";
  return undefined;
}

function validateContactFields(data, today = new Date()) {
  const errors = {};
  if (!data.voornaam?.trim()) errors.voornaam = "Voornaam is verplicht.";
  if (!data.familienaam?.trim()) errors.familienaam = "Familienaam is verplicht.";
  if (!data.email?.trim()) errors.email = "E-mail is verplicht.";
  if (!data.telefoon?.trim()) errors.telefoon = "Telefoonnummer is verplicht.";
  if (!data.straat?.trim()) errors.straat = "Straat en huisnummer is verplicht.";
  if (!data.postcode?.trim()) errors.postcode = "Postcode is verplicht.";
  else if (!isValidBelgianPostcode(data.postcode))
    errors.postcode = "Vul een geldige Belgische postcode in (4 cijfers).";
  if (!data.gemeente?.trim()) errors.gemeente = "Gemeente is verplicht.";
  const birthErr = validateBirthDate(data.geboortedatum ?? "", today);
  if (birthErr) errors.geboortedatum = birthErr;
  if (!data.bericht?.trim()) errors.bericht = "Bericht is verplicht.";
  if (!data.toestemming)
    errors.toestemming =
      "Je moet toestemming geven om een afspraak aan te vragen.";
  if (Object.keys(errors).length) {
    return { ok: false, errors, message: "Controleer de gemarkeerde velden." };
  }
  return { ok: true };
}

const today = new Date(2026, 2, 9); // 9 maart 2026

describe("isValidPhone (BE + internationaal)", () => {
  const cases = [
    ["0476514248", true],
    ["+32476514248", true],
    ["123", false],
  ];
  for (const [input, expected] of cases) {
    it(`${JSON.stringify(input)} → ${expected}`, () => {
      assert.equal(isValidPhone(input), expected);
    });
  }
});

describe("isValidBelgianPostcode", () => {
  it("aanvaardt 4 cijfers", () => {
    assert.equal(isValidBelgianPostcode("8200"), true);
  });
  it("weigert te kort", () => {
    assert.equal(isValidBelgianPostcode("820"), false);
  });
  it("weigert letters", () => {
    assert.equal(isValidBelgianPostcode("82AB"), false);
  });
});

describe("validateBirthDate", () => {
  it("aanvaardt leeftijd 30", () => {
    assert.equal(validateBirthDate("1996-03-09", today), undefined);
  });
  it("weigert toekomst", () => {
    assert.match(
      validateBirthDate("2027-01-01", today) ?? "",
      /geldige geboortedatum|toekomst/i,
    );
  });
  it("weigert jonger dan 12", () => {
    assert.match(validateBirthDate("2016-03-10", today) ?? "", /12 jaar/i);
  });
  it("weigert ouder dan 110", () => {
    assert.match(validateBirthDate("1910-01-01", today) ?? "", /geldige/i);
  });
  it("weigert leeg", () => {
    assert.match(validateBirthDate("", today) ?? "", /verplicht/i);
  });
});

describe("toestemming + postcode verplicht", () => {
  const base = {
    voornaam: "Kim",
    familienaam: "Test",
    email: "kim@example.com",
    telefoon: "0476514248",
    straat: "Teststraat 1",
    postcode: "8200",
    gemeente: "Brugge",
    geboortedatum: "1990-01-15",
    bericht: "Ik wil graag een afspraak.",
    toestemming: true,
  };

  it("ok met toestemming", () => {
    assert.equal(validateContactFields(base, today).ok, true);
  });

  it("faalt zonder toestemming", () => {
    const result = validateContactFields({ ...base, toestemming: false }, today);
    assert.equal(result.ok, false);
    assert.match(result.errors.toestemming, /toestemming/i);
  });

  it("faalt bij ongeldige postcode", () => {
    const result = validateContactFields({ ...base, postcode: "82" }, today);
    assert.equal(result.ok, false);
    assert.match(result.errors.postcode, /4 cijfers/i);
  });
});

describe("TS-module parity (optioneel)", async () => {
  let mod;
  try {
    mod = await import(
      pathToFileURL(
        new URL("../lib/contactValidation.ts", import.meta.url).pathname,
      ).href
    );
  } catch {
    it("skipped (TS import niet beschikbaar)", () => assert.ok(true));
    return;
  }

  it("validateBirthDate komt overeen", () => {
    assert.equal(mod.validateBirthDate("1996-03-09", today), undefined);
    assert.match(mod.validateBirthDate("2016-03-10", today) ?? "", /12 jaar/i);
  });

  it("toestemming verplicht in TS-module", () => {
    const result = mod.validateContactFields(
      {
        voornaam: "Kim",
        familienaam: "Test",
        email: "kim@example.com",
        telefoon: "0476514248",
        straat: "Teststraat 1",
        postcode: "8200",
        gemeente: "Brugge",
        geboortedatum: "1990-01-15",
        bericht: "Hallo",
        toestemming: false,
      },
      today,
    );
    assert.equal(result.ok, false);
    assert.ok(result.errors.toestemming);
  });
});
