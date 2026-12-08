import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { clinic, navigation, openingHours } from "@/lib/data";
import ToothIcon from "@/components/common/ToothIcon";

export default function Footer() {
  return (
    <footer className="surface-dark relative overflow-hidden border-t border-white/10 text-slate-300">
      <div className="grid-glow pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-page relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-18">
        <div>
          <div className="flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-sky-200">
              <ToothIcon className="h-6 w-6" />
            </span>
            <span className="text-base font-semibold leading-tight">
              {clinic.name}
            </span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
            Your smile, our speciality. Dental care in Boloor, Mangaluru, with a
            considered range of treatments for every stage of life.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-200 transition-colors hover:text-white"
          >
            Plan your visit <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-400 transition-colors hover:text-sky-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Visit us
          </h2>
          <address className="mt-5 space-y-4 text-sm not-italic leading-relaxed text-slate-400">
            <p className="flex gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-200"
                aria-hidden="true"
              />
              <span>{clinic.addressLines.join(", ")}</span>
            </p>
            <p className="flex gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-sky-200"
                aria-hidden="true"
              />
              <a
                href={clinic.phoneHref}
                className="transition-colors hover:text-sky-200"
              >
                {clinic.phoneDisplay}
              </a>
            </p>
          </address>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Opening hours
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
            {openingHours.map((slot) => (
              <li key={slot.day} className="flex items-start gap-3">
                <Clock3
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-200"
                  aria-hidden="true"
                />
                <span>
                  <span className="text-slate-300">{slot.day}:</span>{" "}
                  {slot.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {clinic.name}. All rights reserved.</p>
          <p>
            Gallery images are illustrative stock photographs from Pexels, not
            photographs of the clinic.
          </p>
        </div>
      </div>
    </footer>
  );
}
