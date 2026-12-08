import {
  Activity,
  Baby,
  Brush,
  CircleCheck,
  Crown,
  Gem,
  HeartPulse,
  Paintbrush,
  ScanLine,
  Scissors,
  ShieldCheck,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/types";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  checkup: Stethoscope,
  sparkles: Sparkles,
  bridge: Activity,
  emergency: Siren,
  extraction: Scissors,
  filling: Syringe,
  laser: ScanLine,
  guard: ShieldCheck,
  surgery: HeartPulse,
  child: Baby,
  root: CircleCheck,
  cleaning: Brush,
  reshape: Paintbrush,
  crown: Crown,
  smile: Smile,
};

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export default function ServiceIcon({
  name,
  className = "h-6 w-6",
}: ServiceIconProps) {
  const Icon = iconMap[name] ?? Gem;
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
