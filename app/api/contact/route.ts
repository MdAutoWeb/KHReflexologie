import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SMTP_PASS,
  SMTP_USER,
} from "@/lib/contact";
import {
  validateContactSubmission,
  type ContactSubmission,
} from "@/lib/contactSpam";
import { validateContactFields } from "@/lib/contactValidation";

export const runtime = "nodejs";

function createGmailTransport() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

function formatConsentTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())} (Europe/Brussels)`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactSubmission;

    const spamCheck = validateContactSubmission(body, request);
    if (!spamCheck.ok) {
      if (spamCheck.silent) {
        return NextResponse.json(
          {
            success: true,
            message:
              "Afspraakaanvraag verzonden! We nemen zo snel mogelijk contact met je op.",
          },
          { status: 200 },
        );
      }

      return NextResponse.json({ error: spamCheck.message }, { status: 429 });
    }

    const fieldCheck = validateContactFields({
      voornaam: body.voornaam ?? "",
      familienaam: body.familienaam ?? "",
      email: body.email ?? "",
      telefoon: body.telefoon ?? "",
      straat: body.straat ?? "",
      postcode: body.postcode ?? "",
      gemeente: body.gemeente ?? "",
      geboortedatum: body.geboortedatum ?? "",
      bericht: body.bericht ?? "",
      toestemming: Boolean(body.toestemming),
    });

    if (!fieldCheck.ok) {
      console.error("Contact form error type: VALIDATION_ERROR");
      return NextResponse.json(
        { error: fieldCheck.message, errors: fieldCheck.errors },
        { status: 400 },
      );
    }

    if (!SMTP_PASS || !SMTP_USER) {
      console.error("Contact form error type: SMTP_NOT_CONFIGURED");
      return NextResponse.json(
        {
          error: `Het contactformulier is nog niet geactiveerd. Mail ons rechtstreeks via ${CONTACT_EMAIL} of bel ${CONTACT_PHONE}.`,
        },
        { status: 503 },
      );
    }

    const {
      voornaam,
      familienaam,
      email,
      telefoon,
      straat,
      postcode,
      gemeente,
      geboortedatum,
      bericht,
    } = body;
    const volledigeNaam = `${voornaam.trim()} ${familienaam.trim()}`;
    const consentAt = formatConsentTimestamp();

    const subject = `Nieuwe afspraakaanvraag van ${volledigeNaam}`;
    const text = `
Nieuwe afspraakaanvraag via de website:

Voornaam: ${voornaam.trim()}
Familienaam: ${familienaam.trim()}
E-mail: ${email.trim()}
Telefoon: ${telefoon.trim()}
Adres: ${straat.trim()}, ${postcode.trim()} ${gemeente.trim()}
Geboortedatum: ${geboortedatum.trim()}

Bericht:
${bericht.trim()}

Toestemming gegeven: ja (${consentAt})

---
Dit bericht is verzonden via het afspraakformulier op de website.
    `.trim();

    const transporter = createGmailTransport();
    await transporter.sendMail({
      from: `"KH Reflexologie website" <${SMTP_USER}>`,
      to: CONTACT_EMAIL,
      replyTo: email.trim(),
      subject,
      text,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Afspraakaanvraag verzonden! We nemen zo snel mogelijk contact met je op.",
      },
      { status: 200 },
    );
  } catch {
    console.error("Contact form error type: SMTP_ERROR");
    return NextResponse.json(
      {
        error: `Er is een fout opgetreden bij het verzenden. Probeer het later opnieuw of mail rechtstreeks naar ${CONTACT_EMAIL}.`,
      },
      { status: 500 },
    );
  }
}
