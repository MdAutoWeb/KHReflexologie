import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description:
    "Privacyverklaring van KH Reflexologie: welke gegevens we via het afspraakformulier verwerken en waarom.",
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
            verwerkt die je via het afspraakformulier op deze website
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
              <li>Adres (straat + huisnummer, postcode, gemeente)</li>
              <li>Geboortedatum</li>
              <li>Bericht</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Waarom verwerken we deze gegevens?
            </h2>
            <p>
              We gebruiken je gegevens om een afspraak te plannen, een
              klantenfiche bij te houden, eventuele facturatie te verzorgen en
              — indien nodig — attesten op te maken (bijvoorbeeld voor de
              mutualiteit). De rechtsgrond is jouw verzoek tot een afspraak
              (precontractuele stappen) en, waar van toepassing, jouw
              uitdrukkelijke toestemming.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Gezondheidsinformatie
            </h2>
            <p>
              Eventuele gezondheidsinformatie die je in je bericht vermeldt,
              verwerken we alleen met jouw uitdrukkelijke toestemming via het
              vinkje op het formulier, en uitsluitend voor jouw behandeling /
              afspraak.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Opslag op de website
            </h2>
            <p>
              De website slaat jouw formuliergegevens niet op in een database.
              Bij verzending gaan de gegevens enkel per e-mail naar Kimberley
              (KH Reflexologie).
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
              van de website kan technische logs bijhouden (zonder de inhoud van
              je bericht).
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-serif text-[#3F342C] mb-3 font-light">
              Jouw rechten
            </h2>
            <p>
              Je hebt het recht op inzage, verbetering en verwijdering van je
              gegevens, en om je toestemming in te trekken, binnen de grenzen
              van de AVG. Je kunt ook een klacht indienen bij de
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
            Laatst bijgewerkt: maart 2026.{" "}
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
