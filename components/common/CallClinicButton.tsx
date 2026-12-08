import { Phone } from "lucide-react";
import { clinic } from "@/lib/data";

interface CallClinicButtonProps {
  className?: string;
  label?: string;
  variant?: "primary" | "glass";
}

export default function CallClinicButton({
  className = "",
  label = "Call Clinic",
  variant = "primary",
}: CallClinicButtonProps) {
  return (
    <a
      href={clinic.phoneHref}
      aria-label={`${label}: ${clinic.phoneDisplay}`}
      className={`${variant === "primary" ? "btn-primary" : "btn-glass"} ${className}`}
    >
      <Phone size={17} strokeWidth={2} aria-hidden="true" />
      {label}
    </a>
  );
}
