import { ArrowUpRight } from "lucide-react";
import GlassCard from "@/components/common/GlassCard";
import ServiceIcon from "@/components/common/ServiceIcon";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  return (
    <div className="perspective-card h-full">
      <GlassCard className="group flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-gradient-to-br from-sky-100 to-white/40 text-ocean shadow-[0_10px_25px_-14px_rgba(23,134,189,0.7)]">
            <ServiceIcon name={service.icon} className="h-6 w-6" />
          </span>
          <span className="text-[0.7rem] font-semibold tracking-[0.18em] text-slate-400">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">
          {service.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {service.description}
        </p>
        <ArrowUpRight
          className="mt-5 h-4 w-4 self-end text-ocean/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </GlassCard>
    </div>
  );
}
