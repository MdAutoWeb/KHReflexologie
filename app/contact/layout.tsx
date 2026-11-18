import type { Metadata } from "next";
import LocalBusinessSchema from "../components/LocalBusinessSchema";

export const metadata: Metadata = {
  title: "Contact & afspraak – Sint-Andries Brugge",
  description:
    "Maak een afspraak of stel je vraag. KH Reflexologie in Sint-Andries (Brugge) – Grote Ede 35. Telefoon: +32 (0) 476 51 42 48.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | KH Reflexologie Sint-Andries",
    description:
      "Boek je afspraak of stuur een bericht. Praktijk in Sint-Andries, Brugge.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LocalBusinessSchema path="/contact" />
      {children}
    </>
  );
}
