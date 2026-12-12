import { Clock3 } from "lucide-react";
import { openingHours } from "@/lib/data";

export default function OpeningHours() {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-navy">
        <Clock3 className="h-5 w-5 text-ocean" aria-hidden="true" />
        Opening hours
      </h3>
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {openingHours.map((slot) => (
          <li
            key={slot.day}
            className={`rounded-xl border px-3 py-2 ${
              slot.closed
                ? "border-navy/5 bg-white/40"
                : slot.day === "Saturday"
                  ? "border-ocean/25 bg-ocean/5"
                  : "border-navy/5 bg-white/70"
            }`}
          >
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.1em] text-slate-400">
              {slot.day}
            </p>
            <p
              className={`mt-0.5 text-sm font-medium ${
                slot.closed ? "text-slate-400" : "text-navy"
              }`}
            >
              {slot.hours}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-500">
        Appointments are confirmed during opening hours. Call ahead for
        same-day visits.
      </p>
    </div>
  );
}
