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
              "Bericht verzonden! We nemen zo snel mogelijk contact met je op.",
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
      gemeente: body.gemeente ?? "",
      bericht: body.bericht ?? "",
    });

    if (!fieldCheck.ok) {
      return NextResponse.json(
        { error: fieldCheck.message, errors: fieldCheck.errors },
        { status: 400 },
      );
    }

    if (!SMTP_PASS || !SMTP_USER) {
      console.error("SMTP_USER of SMTP_PASS is niet ingesteld");
      return NextResponse.json(
        {
          error: `Het contactformulier is nog niet geactiveerd. Mail ons rechtstreeks via ${CONTACT_EMAIL} of bel ${CONTACT_PHONE}.`,
        },
        { status: 503 },
      );
    }

    const { voornaam, familienaam, email, telefoon, gemeente, bericht } = body;
    const volledigeNaam = `${voornaam.trim()} ${familienaam.trim()}`;

    const subject = `Nieuw contactformulier bericht van ${volledigeNaam}`;
    const text = `
Nieuw bericht ontvangen via het contactformulier:

Voornaam: ${voornaam.trim()}
Familienaam: ${familienaam.trim()}
E-mail: ${email.trim()}
Telefoon: ${telefoon.trim()}
Gemeente: ${gemeente.trim()}

Bericht:
${bericht.trim()}

---
Dit bericht is verzonden via het contactformulier op de website.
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
          "Bericht verzonden! We nemen zo snel mogelijk contact met je op.",
      },
      { status: 200 },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Contact form SMTP error:", message);

    return NextResponse.json(
      {
        error: `Er is een fout opgetreden bij het verzenden. Probeer het later opnieuw of mail rechtstreeks naar ${CONTACT_EMAIL}.`,
      },
      { status: 500 },
    );
  }
}
