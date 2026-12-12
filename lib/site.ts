import { clinic, openingHours } from "@/lib/data";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

function to24Hour(time: string): string | null {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

const openingHoursSpecification = openingHours
  .filter((entry) => !entry.closed)
  .map((entry) => {
    const [opens, closes] = entry.hours.split(/[–—]/);
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.day,
      opens: to24Hour(opens),
      closes: to24Hour(closes),
    };
  });

export const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: clinic.name,
  description: `${clinic.name} is a dental clinic in ${clinic.neighbourhood}, ${clinic.city}, offering preventive, restorative, cosmetic, laser and paediatric dentistry.`,
  url: siteUrl,
  telephone: clinic.phoneHref.startsWith("tel:")
    ? clinic.phoneHref.slice("tel:".length)
    : undefined,
  email: clinic.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.addressLines[0]}, ${clinic.addressLines[1]}`,
    addressLocality: clinic.neighbourhood,
    addressRegion: "Karnataka",
    postalCode: "560038",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: clinic.city,
  },
  hasMap: clinic.mapLink,
  openingHoursSpecification,
};

export const clinicSchemaJson = JSON.stringify(clinicSchema).replace(
  /</g,
  "\\u003c",
);
