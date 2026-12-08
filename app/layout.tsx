import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { clinic } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${clinic.name} | ${clinic.tagline}`,
    template: `%s | ${clinic.name}`,
  },
  description:
    "Speciality Dental Clinic in Boloor, Mangaluru offers a wide range of dental treatments, from routine check-ups and cleaning to restorative, cosmetic, laser and paediatric dentistry. Call 0824 249 3581.",
  keywords: [
    "dental clinic Mangaluru",
    "dentist Boloor",
    "Speciality Dental Clinic",
    "dental care Kodailbail",
  ],
  openGraph: {
    title: `${clinic.name} | ${clinic.tagline}`,
    description:
      "Dental care in Boloor, Mangaluru. Explore our services and opening hours.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
