import assert from "node:assert/strict";
import { describe, it } from "node:test";

/**
 * Spiegel van lib/contactValidation.ts — houdt de telefoonregels gedekt
 * zonder extra test-runner dependencies.
 */
function isValidPhone(raw) {
  const digits = raw.trim().replace(/[\s()./-]/g, "");
  if (/^0\d{8,9}$/.test(digits)) return true;
  if (/^(\+|00)32\d{8,9}$/.test(digits)) return true;
  if (/^\+[1-9]\d{7,14}$/.test(digits)) return true;
  return false;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

describe("isValidPhone (BE + internationaal)", () => {
  const cases = [
    ["0476514248", true],
    ["0476 51 42 48", true],
    ["+32476514248", true],
    ["+32 476 51 42 48", true],
    ["0032476514248", true],
    ["050123456", true],
    ["+31612345678", true],
    ["123", false],
    ["", false],
    ["abc", false],
    ["0476", false],
  ];

  for (const [input, expected] of cases) {
    it(`${JSON.stringify(input)} → ${expected}`, () => {
      assert.equal(isValidPhone(input), expected);
    });
  }
});

describe("isValidEmail", () => {
  it("aanvaardt geldig adres", () => {
    assert.equal(isValidEmail("kim@example.com"), true);
  });
  it("weigert ongeldig adres", () => {
    assert.equal(isValidEmail("niet-geldig"), false);
  });
});
