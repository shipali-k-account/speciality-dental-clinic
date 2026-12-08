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

export interface GalleryImage {
  id: string;
  title: string;
  category: "Clinic interiors" | "Treatment rooms" | "Equipment" | "Care & comfort";
  src: string;
  name: string;
  photographer: string;
  alt: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  closed?: boolean;
}
