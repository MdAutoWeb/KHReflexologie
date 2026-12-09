import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description:
    "Privacyverklaring van KH Reflexologie: welke gegevens we via het contactformulier verwerken en waarom.",
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white pt-32 pb-20 md:pb-28 px-6">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-serif text-[#3F342C] mb-8 font-light">
          Privacyverklaring
        </h1>

        <div className="space-y-8 text-[#3F342C]/80 text-base leading-relaxed font-light">
          <p>
            Deze privacyverklaring legt uit hoe KH Reflexologie persoonsgegevens
            verwerkt die je via het contactformulier op deze website
            doorgeeft.
          </p>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Verwerkingsverantwoordelijke
            </h2>
            <p>
              KH Reflexologie (Kimberley)
              <br />
              E-mail:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-2 hover:text-[#3F342C]"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Welke gegevens vragen we via het formulier?
            </h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Voornaam</li>
              <li>Familienaam</li>
              <li>E-mailadres</li>
              <li>Telefoonnummer</li>
              <li>Gemeente</li>
              <li>Bericht</li>
            </ul>
            <p className="mt-3">
              We vragen geen geboortedatum en geen volledig woonadres via dit
              formulier.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Waarom verwerken we deze gegevens?
            </h2>
            <p>
              We gebruiken je gegevens uitsluitend om je bericht te beantwoorden,
              contact met je op te nemen en/of een afspraak voor therapeutische
              reflexologie te plannen. De rechtsgrond is jouw verzoek tot
              contact (precontractuele stappen / gerechtvaardigd belang om je
              vraag te beantwoorden).
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Bewaartermijn
            </h2>
            <p>
              We bewaren je gegevens zolang dat nodig is voor het contact of de
              afspraak, en maximaal 2 jaar als er geen verder contact meer is.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Delen met derden
            </h2>
            <p>
              We verkopen je gegevens niet. Voor het versturen van e-mail kan
              gebruik worden gemaakt van een technische e-maildienst. De hosting
              van de website kan eveneens persoonsgegevens technisch
              verwerken (logs).
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Jouw rechten
            </h2>
            <p>
              Je hebt het recht om je gegevens in te kijken, te laten
              verbeteren, te laten wissen of de verwerking te beperken, binnen
              de grenzen van de AVG. Je kunt ook een klacht indienen bij de
              Gegevensbeschermingsautoriteit (
              <a
                href="https://www.gegevensbeschermingsautoriteit.be"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#3F342C]"
              >
                gegevensbeschermingsautoriteit.be
              </a>
              ).
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Contact voor privacyvragen
            </h2>
            <p>
              Voor vragen over privacy of om je rechten uit te oefenen, mail
              naar{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-2 hover:text-[#3F342C]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <p className="text-sm text-[#3F342C]/55 pt-4">
            Laatst bijgewerkt: december 2026.{" "}
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-[#3F342C]"
            >
              Terug naar contact
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
