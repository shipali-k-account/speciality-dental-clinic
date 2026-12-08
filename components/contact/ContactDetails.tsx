import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { clinic } from "@/lib/data";

interface ContactDetailsProps {
  dark?: boolean;
}

export default function ContactDetails({ dark = false }: ContactDetailsProps) {
  const muted = dark ? "text-slate-300" : "text-slate-600";
  const label = dark ? "text-sky-200" : "text-ocean";

  return (
    <div>
      <h3
        className={`text-lg font-semibold tracking-tight ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        Contact details
      </h3>
      <address className={`mt-5 space-y-5 text-sm not-italic ${muted}`}>
        <div className="flex gap-3">
          <MapPin className={`mt-0.5 h-5 w-5 shrink-0 ${label}`} aria-hidden="true" />
          <p className="leading-relaxed">
            <span className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>
              Address
            </span>
            <br />
            {clinic.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
        <div className="flex gap-3">
          <Phone className={`mt-0.5 h-5 w-5 shrink-0 ${label}`} aria-hidden="true" />
          <p className="leading-relaxed">
            <span className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>
              Phone
            </span>
            <br />
            <a
              href={clinic.phoneHref}
              className={`inline-block transition-colors ${label} hover:underline`}
            >
              {clinic.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="flex gap-3">
          <Mail className={`mt-0.5 h-5 w-5 shrink-0 ${label}`} aria-hidden="true" />
          <p className="leading-relaxed">
            <span className={`font-semibold ${dark ? "text-white" : "text-navy"}`}>
              Email
            </span>
            <br />
            <a
              href={`mailto:${clinic.email}`}
              className={`inline-block transition-colors ${label} hover:underline`}
            >
              {clinic.email}
            </a>
          </p>
        </div>
      </address>
      <a
        href={clinic.mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
          dark
            ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
            : "border-ocean/25 bg-ocean/5 text-ocean hover:bg-ocean/10"
        }`}
      >
        <Navigation className="h-4 w-4" aria-hidden="true" />
        Get directions
      </a>
      <p className={`mt-3 text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
        Demo website — the contact details above are fictional.
      </p>
    </div>
  );
}
