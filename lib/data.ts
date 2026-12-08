import type {
  GalleryImage,
  OpeningHour,
  Service,
  ServiceCategory,
} from "@/types";

export const clinic = {
  name: "Speciality Dental Clinic",
  shortName: "Speciality Dental",
  tagline: "Your Smile, Our Speciality.",
  phoneDisplay: "0824 249 3581",
  phoneHref: "tel:+918242493581",
  addressLines: [
    "2nd Floor, Mahendra Arcade",
    "KRR Road, Boloor, Kodailbail",
    "Mangaluru, Karnataka 575003",
    "India",
  ],
  mapEmbed:
    "https://www.google.com/maps?q=Mahendra%20Arcade%20KRR%20Road%20Boloor%20Kodailbail%20Mangaluru&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Mahendra%20Arcade%20KRR%20Road%20Boloor%20Kodailbail%20Mangaluru",
} as const;

export const openingHours: OpeningHour[] = [
  { day: "Monday", hours: "11:00 AM – 7:00 PM" },
  { day: "Tuesday", hours: "11:00 AM – 7:00 PM" },
  { day: "Wednesday", hours: "11:00 AM – 7:00 PM" },
  { day: "Thursday", hours: "11:00 AM – 7:00 PM" },
  { day: "Friday", hours: "11:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "2:00 PM – 7:00 PM" },
  { day: "Sunday", hours: "Closed", closed: true },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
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

export const galleryImages: GalleryImage[] = [
  {
    id: "clinic-interior",
    title: "Clinic interior",
    category: "Clinic interiors",
    src: "https://images.pexels.com/photos/5355921/pexels-photo-5355921.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Interior of a Dentist Office with Chairs and Equipment",
    photographer: "Tima Miroshnichenko",
    alt: "Illustrative stock photograph of a bright dental clinic interior",
  },
  {
    id: "treatment-room",
    title: "Treatment room",
    category: "Treatment rooms",
    src: "https://images.pexels.com/photos/6809642/pexels-photo-6809642.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Dental Clinic with White Walls and Gray Floor",
    photographer: "Pavel Danilyuk",
    alt: "Illustrative stock photograph of a clean dental treatment room",
  },
  {
    id: "dental-equipment",
    title: "Dental equipment",
    category: "Equipment",
    src: "https://images.pexels.com/photos/15771800/pexels-photo-15771800.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Interior of a Dental Office with Medical Instruments",
    photographer: "Gaspar Osorio",
    alt: "Illustrative stock photograph of dental instruments arranged in a clinic",
  },
  {
    id: "clinic-facility",
    title: "Clinic facility",
    category: "Clinic interiors",
    src: "https://images.pexels.com/photos/5355863/pexels-photo-5355863.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Dental Facility",
    photographer: "Tima Miroshnichenko",
    alt: "Illustrative stock photograph of a modern dental facility",
  },
  {
    id: "chair-and-equipment",
    title: "Dental chair and equipment",
    category: "Treatment rooms",
    src: "https://images.pexels.com/photos/6812480/pexels-photo-6812480.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Dental Chair and Equipment in a Clinic",
    photographer: "Pavel Danilyuk",
    alt: "Illustrative stock photograph of a dental chair and clinical equipment",
  },
  {
    id: "clinical-setup",
    title: "Clinical setup",
    category: "Equipment",
    src: "https://images.pexels.com/photos/12427085/pexels-photo-12427085.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Dental Clinic",
    photographer: "Arash Iyone",
    alt: "Illustrative stock photograph of a dental clinical setup",
  },
  {
    id: "bright-treatment-room",
    title: "Bright treatment room",
    category: "Treatment rooms",
    src: "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "A Clinic with Dental Equipment",
    photographer: "Tima Miroshnichenko",
    alt: "Illustrative stock photograph of a bright dental treatment room",
  },
  {
    id: "patient-comfort",
    title: "Patient comfort",
    category: "Care & comfort",
    src: "https://images.pexels.com/photos/5355858/pexels-photo-5355858.jpeg?auto=compress&cs=tinysrgb&w=1200",
    name: "Dental Facility with Blue Chair",
    photographer: "Tima Miroshnichenko",
    alt: "Illustrative stock photograph of a dental chair in a clinic",
  },
];

export const aboutImage = galleryImages[1];
