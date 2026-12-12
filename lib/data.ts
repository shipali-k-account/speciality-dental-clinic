import type {
  GalleryFilter,
  GalleryImage,
  OpeningHour,
  Service,
  ServiceCategory,
  TeamMember,
} from "@/types";

const phoneDigits = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "").replace(
  /\D/g,
  "",
);
const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  "",
);

function formatPhone(digits: string) {
  return digits.length === 10
    ? `${digits.slice(0, 5)} ${digits.slice(5)}`
    : digits;
}

export const clinic = {
  name: "Smile Studio Dental Clinic",
  shortName: "Smile Studio",
  tagline: "Bright Smiles, Every Day.",
  phoneDisplay: formatPhone(phoneDigits) || "Call the clinic",
  phoneHref: phoneDigits ? `tel:+91${phoneDigits}` : "/contact",
  whatsappNumber: whatsappDigits,
  email: "hello@smilestudio.example",
  addressLines: [
    "2nd Floor, Sunshine Plaza",
    "12 Demo Street, Indiranagar",
    "Bengaluru, Karnataka 560038",
    "India",
  ],
  city: "Bengaluru",
  neighbourhood: "Indiranagar",
  mapEmbed:
    "https://www.google.com/maps?q=Indiranagar%20Bengaluru&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Indiranagar%20Bengaluru",
} as const;

export const openingHours: OpeningHour[] = [
  { day: "Monday", hours: "9:30 AM – 6:30 PM" },
  { day: "Tuesday", hours: "9:30 AM – 6:30 PM" },
  { day: "Wednesday", hours: "9:30 AM – 6:30 PM" },
  { day: "Thursday", hours: "9:30 AM – 6:30 PM" },
  { day: "Friday", hours: "9:30 AM – 6:30 PM" },
  { day: "Saturday", hours: "10:00 AM – 2:00 PM" },
  { day: "Sunday", hours: "Closed", closed: true },
];

export const team: TeamMember[] = [
  {
    name: "Dr. Aarav Mehta",
    role: "General Dentist",
    qualification: "BDS",
    experience: "9 years of experience",
    bio: "Focuses on routine check-ups, preventive care and restorative treatments.",
  },
  {
    name: "Dr. Neha Kapoor",
    role: "Cosmetic Dentist",
    qualification: "BDS, MDS",
    experience: "7 years of experience",
    bio: "Interested in smile design, veneers and minimally invasive cosmetic care.",
  },
  {
    name: "Dr. Rohan Iyer",
    role: "Paediatric Dentist",
    qualification: "BDS, MDS (Paedodontics)",
    experience: "6 years of experience",
    bio: "Provides preventive and routine dental care for children and young patients.",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Appointment", href: "/appointment" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceCategories: ServiceCategory[] = [
  {
    id: "preventive-care",
    title: "Preventive & Routine Care",
    description: "Everyday care that keeps oral health on track.",
    icon: "checkup",
    services: [
      {
        name: "Check-ups",
        description: "Routine examinations and discussions about your oral health.",
        icon: "checkup",
      },
      {
        name: "Teeth cleaning",
        description: "Professional cleaning visits for a fresh, comfortable smile.",
        icon: "cleaning",
      },
      {
        name: "Fillings and sealants",
        description: "Care for damaged teeth and protective sealants.",
        icon: "filling",
      },
      {
        name: "Mouth guards",
        description: "Custom-guarded protection for everyday use and sport.",
        icon: "guard",
      },
    ],
  },
  {
    id: "restorative-care",
    title: "Restorative Care",
    description: "Treatment options for damaged, missing or extracted teeth.",
    icon: "crown",
    services: [
      {
        name: "Root canals",
        description: "Treatment for teeth with deep decay or infection.",
        icon: "root",
      },
      {
        name: "Extractions",
        description: "Removal of teeth when it is the appropriate option.",
        icon: "extraction",
      },
      {
        name: "Dentures and bridges",
        description: "Solutions to replace one or more missing teeth.",
        icon: "bridge",
      },
      {
        name: "Veneers and crowns",
        description: "Restorative and aesthetic options for tooth shape and appearance.",
        icon: "crown",
      },
    ],
  },
  {
    id: "cosmetic-care",
    title: "Cosmetic Dentistry",
    description: "Focused treatments for the look and feel of your smile.",
    icon: "sparkles",
    services: [
      {
        name: "Cosmetic procedures",
        description: "A range of treatments aimed at improving smile aesthetics.",
        icon: "sparkles",
      },
      {
        name: "Teeth reshaping",
        description: "Subtle contouring to refine the appearance of teeth.",
        icon: "reshape",
      },
      {
        name: "Laser dentistry",
        description: "Laser-assisted dental procedures offered at the clinic.",
        icon: "laser",
      },
    ],
  },
  {
    id: "specialist-care",
    title: "Specialist & Emergency Care",
    description: "Additional procedures and urgent dental attention.",
    icon: "surgery",
    services: [
      {
        name: "Oral surgery",
        description: "Surgical dental procedures provided by the clinic.",
        icon: "surgery",
      },
      {
        name: "Emergency care",
        description: "Dental care when an urgent issue arises during opening hours.",
        icon: "emergency",
      },
    ],
  },
  {
    id: "paediatric-care",
    title: "Paediatric Dentistry",
    description: "Dental care focused on younger patients.",
    icon: "child",
    services: [
      {
        name: "Paediatric dentistry",
        description: "Routine and preventive dental care for children.",
        icon: "child",
      },
      {
        name: "Paediatric dental procedures",
        description: "Dental procedures tailored to younger patients.",
        icon: "smile",
      },
    ],
  },
];

export const allServices: Service[] = serviceCategories.flatMap(
  (category) => category.services,
);

export const featuredServices: Service[] = [
  allServices[0],
  allServices[1],
  allServices[4],
  allServices[6],
  allServices[9],
  allServices[11],
].filter((service): service is Service => Boolean(service));

export const galleryFilters: GalleryFilter[] = [
  "All",
  "Clinic",
  "Treatment",
  "Equipment",
  "Care",
];

export const galleryImages: GalleryImage[] = [
  {
    id: "clinic-interior",
    title: "Modern clinic",
    category: "Clinic",
    src: "https://images.pexels.com/photos/5355921/pexels-photo-5355921.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a bright dental clinic interior",
    width: 1200,
    height: 1800,
  },
  {
    id: "treatment-room",
    title: "Treatment room",
    category: "Treatment",
    src: "https://images.pexels.com/photos/6809642/pexels-photo-6809642.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a clean dental treatment room",
    width: 1200,
    height: 801,
  },
  {
    id: "dental-equipment",
    title: "Dental instruments",
    category: "Equipment",
    src: "https://images.pexels.com/photos/15771800/pexels-photo-15771800.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of dental instruments arranged in a clinic",
    width: 1200,
    height: 800,
  },
  {
    id: "clinic-facility",
    title: "Welcome area",
    category: "Clinic",
    src: "https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a modern dental facility",
    width: 1200,
    height: 800,
  },
  {
    id: "chair-and-equipment",
    title: "Dental chair",
    category: "Treatment",
    src: "https://images.pexels.com/photos/6812480/pexels-photo-6812480.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a dental chair and clinical equipment",
    width: 1200,
    height: 1797,
  },
  {
    id: "clinical-setup",
    title: "Clinical setup",
    category: "Equipment",
    src: "https://images.pexels.com/photos/12427085/pexels-photo-12427085.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a dental clinical setup",
    width: 1200,
    height: 1604,
  },
  {
    id: "bright-treatment-room",
    title: "Procedure room",
    category: "Treatment",
    src: "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a bright dental treatment room",
    width: 1200,
    height: 800,
  },
  {
    id: "patient-comfort",
    title: "Patient comfort",
    category: "Care",
    src: "https://images.pexels.com/photos/5355858/pexels-photo-5355858.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Illustrative stock photograph of a dental chair in a clinic",
    width: 1200,
    height: 800,
  },
];

export const aboutImage = galleryImages[1];
