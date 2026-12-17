import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_INFO } from "@/data/content";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const editorial = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GTCGlobal | Integrated Contracting & Manpower Solutions in UAE",
  description: SITE_INFO.description,
  openGraph: {
    title: "GTCGlobal | Integrated Contracting & Manpower Solutions",
    description: SITE_INFO.description,
    type: "website",
    locale: "en_AE",
    siteName: SITE_INFO.brandName,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_INFO.brandName,
  description: SITE_INFO.description,
  telephone: SITE_INFO.phone,
  email: SITE_INFO.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: "United Arab Emirates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${editorial.variable}`}>
      <body className="font-sans text-text antialiased bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
