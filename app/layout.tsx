import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { getSiteUrl } from "@/lib/localBusinessSchema";

const siteUrl = getSiteUrl();

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Voetreflexologie Sint-Andries Brugge | KH Reflexologie – Kimberley",
    template: "%s | KH Reflexologie Sint-Andries",
  },
  description:
    "Voetreflexologie en voetmassage in Sint-Andries (Brugge). Landen bij jezelf, te beginnen bij je voeten. Boek jouw moment van rust bij KH Reflexologie.",
  keywords: [
    "voetreflexologie Sint-Andries",
    "voetreflexologie Brugge",
    "voetmassage Brugge",
    "reflexologie Sint-Andries",
    "reflexologie Brugge",
    "KH Reflexologie",
    "Kimberley Hwong",
    "ontspanning Brugge",
  ],
  authors: [{ name: "Kimberley Hwong" }],
  creator: "KH Reflexologie",
  openGraph: {
    type: "website",
    locale: "nl_BE",
    url: siteUrl,
    siteName: "KH Reflexologie",
    title: "Voetreflexologie Sint-Andries Brugge | KH Reflexologie",
    description:
      "Voetreflexologie en voetmassage in Sint-Andries (Brugge). Landen bij jezelf, te beginnen bij je voeten.",
    images: [
      {
        url: "/images/KImberley_reflexologie_24.jpg",
        width: 1200,
        height: 630,
        alt: "KH Reflexologie – voetreflexologie in Sint-Andries, Brugge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Voetreflexologie Sint-Andries Brugge | KH Reflexologie",
    description:
      "Voetreflexologie en voetmassage in Sint-Andries (Brugge). Landen bij jezelf, te beginnen bij je voeten.",
    images: ["/images/KImberley_reflexologie_24.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${playfair.variable} antialiased`}
      >
        <Header />
        <main className="min-h-screen pt-0 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
