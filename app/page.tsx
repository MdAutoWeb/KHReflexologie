import type { Metadata } from "next";
import Hero from "./components/Hero";
import CTA from "./components/CTA";
import QuoteBanner from "./components/QuoteBanner";
import LocalBusinessSchema from "./components/LocalBusinessSchema";

export const metadata: Metadata = {
  title: {
    absolute: "Voetreflexologie Sint-Andries Brugge | KH Reflexologie",
  },
  description:
    "Landen bij jezelf, te beginnen bij je voeten. Voetreflexologie en voetmassage in Sint-Andries (Brugge) – een warme praktijk waar je mag ontsnappen aan het moeten.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Voetreflexologie Sint-Andries Brugge | KH Reflexologie",
    description:
      "Voetreflexologie en voetmassage in Sint-Andries (Brugge). Boek jouw moment van rust.",
    url: "/",
  },
};

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      <div>
        <Hero
          title="Even ontsnappen aan het 'moeten'?"
          imageUrl="/images/KImberley_reflexologie_24.jpg"
          showIntro={true}
          introVariant="short"
          showIntroCta={true}
          showTestimonial={true}
          fadeBottom={true}
        />

        <QuoteBanner
          soft
          quote="Wist je dat je hele lichaam wordt weerspiegeld in je voeten?"
        />

        <CTA />
      </div>
    </>
  );
}
