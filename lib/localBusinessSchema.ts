import { getCurrentLocation } from "./location";
import { CONTACT_EMAIL } from "./contact";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kimberleyhwong.com";

const BUSINESS = {
  name: "KH Reflexologie",
  alternateName: "Kimberley Hwong Reflexologie",
  telephone: "+32476514248",
  email: CONTACT_EMAIL,
  taxID: "BE0782.960.046",
  priceRange: "€€",
  areaServed: [
    "Sint-Andries",
    "Brugge",
    "Assebroek",
    "Sint-Michiels",
    "Beernem",
    "Oostkamp",
    "Damme",
    "Zedelgem",
  ],
  sameAs: [
    "https://www.facebook.com/voetreflexologiekh/",
    "https://www.instagram.com/reflexologie_kh/",
  ],
} as const;

export function getSiteUrl(): string {
  return SITE_URL.replace(/\/$/, "");
}

export function getLocalBusinessSchema(path = "") {
  const siteUrl = getSiteUrl();
  const pageUrl = path
    ? `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`
    : siteUrl;
  const location = getCurrentLocation();

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": `${siteUrl}/#localbusiness`,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    image: [
      `${siteUrl}/images/Logo.png`,
      `${siteUrl}/images/KImberley_reflexologie_24.jpg`,
    ],
    logo: `${siteUrl}/images/Logo.png`,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    taxID: BUSINESS.taxID,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: location.region,
      postalCode: location.postalCode,
      addressCountry: "BE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.latitude,
      longitude: location.longitude,
    },
    areaServed: BUSINESS.areaServed.map((city) => ({
      "@type": "City",
      name: city,
    })),
    url: pageUrl,
    priceRange: BUSINESS.priceRange,
    description:
      "Voetreflexologie en ontspannende voetmassage in Sint-Andries (Brugge). Een warme praktijk waar je mag landen bij jezelf.",
    sameAs: BUSINESS.sameAs,
  };
}
