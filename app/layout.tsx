import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import NavbarWithSession from "@/components/layout/NavbarWithSession";
import Footer from "@/components/layout/Footer";
import { clinic } from "@/lib/data";
import { clinicSchemaJson, siteUrl } from "@/lib/site";

const description = `${clinic.name} in ${clinic.neighbourhood}, ${clinic.city} offers a wide range of dental treatments, from routine check-ups and cleaning to restorative, cosmetic, laser and paediatric dentistry. Call ${clinic.phoneDisplay}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${clinic.name} | ${clinic.tagline}`,
    template: `%s | ${clinic.name}`,
  },
  description,
  applicationName: clinic.name,
  authors: [{ name: clinic.name, url: siteUrl }],
  creator: clinic.name,
  publisher: clinic.name,
  category: "health",
  keywords: [
    "dental clinic Bengaluru",
    "dentist Indiranagar",
    "Smile Studio Dental Clinic",
    "dental care Bengaluru",
    "root canal Bengaluru",
    "teeth cleaning Indiranagar",
    "paediatric dentist Bengaluru",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${clinic.name} | ${clinic.tagline}`,
    description: `Dental care in ${clinic.neighbourhood}, ${clinic.city}. Explore our services and opening hours.`,
    type: "website",
    locale: "en_IN",
    siteName: clinic.name,
    url: "/",
  },
  twitter: {
    card: "summary",
    title: `${clinic.name} | ${clinic.tagline}`,
    description: `Dental care in ${clinic.neighbourhood}, ${clinic.city}. Explore our services and opening hours.`,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2740",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <link
          rel="preload"
          href="/fonts/Geist-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: clinicSchemaJson }}
        />
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Suspense fallback={<Navbar initialUser={null} />}>
          <NavbarWithSession />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
