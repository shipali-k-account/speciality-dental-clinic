export type ServiceIconName =
  | "checkup"
  | "sparkles"
  | "bridge"
  | "emergency"
  | "extraction"
  | "filling"
  | "laser"
  | "guard"
  | "surgery"
  | "child"
  | "root"
  | "cleaning"
  | "reshape"
  | "crown"
  | "smile";

export interface Service {
  name: string;
  description: string;
  icon: ServiceIconName;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  services: Service[];
}

export type GalleryCategory = "Clinic" | "Treatment" | "Equipment" | "Care";

export type GalleryFilter = "All" | GalleryCategory;

export interface GalleryImage {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  bio: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  closed?: boolean;
}
