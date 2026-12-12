import { MessageCircle } from "lucide-react";
import { clinic } from "@/lib/data";

export default function WhatsAppCard() {
  const message = encodeURIComponent(
    `Hello ${clinic.name}, I have a question.`,
  );

  return (
    <div className="rounded-3xl border border-ocean/15 bg-gradient-to-br from-sky-50/80 to-white/70 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-base font-semibold tracking-tight text-navy">
            Prefer WhatsApp?
          </h3>
          <p className="mt-0.5 text-[0.75rem] text-slate-500">
            Send a message and the clinic will reply during opening hours.
          </p>
        </div>
      </div>
      <a
        href={`https://wa.me/${clinic.whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-4 w-full !py-2.5"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Chat on WhatsApp
      </a>
    </div>
  );
}
