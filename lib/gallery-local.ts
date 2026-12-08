export interface LocalGalleryImage {
  id: string;
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
  category: "Clinic" | "Recognition";
}

export type LocalGalleryFilter = "All" | LocalGalleryImage["category"];

export const localGalleryFilters: LocalGalleryFilter[] = [
  "All",
  "Clinic",
  "Recognition",
];

export const localGalleryImages: LocalGalleryImage[] = [
  {
    id: "photo1",
    src: "/images/gallery/photo1.jpg",
    title: "At the clinic",
    alt: "Black-and-white photograph of a dentist standing in a dental treatment room",
    width: 243,
    height: 174,
    category: "Clinic",
  },
  {
    id: "photo2",
    src: "/images/gallery/photo2.webp",
    title: "Conference moment",
    alt: "Dental professionals at a conference award ceremony",
    width: 1360,
    height: 904,
    category: "Recognition",
  },
  {
    id: "photo3",
    src: "/images/gallery/photo3.webp",
    title: "Research recognition",
    alt: "Framed research award certificate displayed beside a plant",
    width: 1109,
    height: 1020,
    category: "Recognition",
  },
  {
    id: "photo4",
    src: "/images/gallery/photo4.webp",
    title: "Treatment room",
    alt: "Dental treatment room with two blue dental chairs and equipment",
    width: 514,
    height: 1020,
    category: "Clinic",
  },
  {
    id: "photo5",
    src: "/images/gallery/photo5.webp",
    title: "Academic recognition",
    alt: "Dental professional holding a framed certificate in front of a college building photograph",
    width: 471,
    height: 1020,
    category: "Recognition",
  },
  {
    id: "photo6",
    src: "/images/gallery/photo6.webp",
    title: "Patient care",
    alt: "Dentist providing treatment to a patient in a dental chair",
    width: 574,
    height: 1020,
    category: "Clinic",
  },
  {
    id: "photo7",
    src: "/images/gallery/photo7.webp",
    title: "Clinic interior",
    alt: "Paediatric dental treatment room with blue dental chairs and cartoon decorations",
    width: 1360,
    height: 907,
    category: "Clinic",
  },
  {
    id: "photo8",
    src: "/images/gallery/photo8.webp",
    title: "Clinical care",
    alt: "Dental professional treating a patient under a clinic light",
    width: 1280,
    height: 879,
    category: "Clinic",
  },
];
