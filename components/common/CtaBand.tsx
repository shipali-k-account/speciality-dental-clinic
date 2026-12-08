import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CallClinicButton from "@/components/common/CallClinicButton";

interface CtaBandProps {
  title?: string;
  description?: string;
}

export default function CtaBand({
  title = "Have a question about a treatment?",
  description = "Call the clinic during opening hours, or send an enquiry and we can help you find the right information.",
}: CtaBandProps) {
  return (
    <section className="surface-dark relative overflow-hidden py-18 text-white">
      <div className="grid-glow pointer-events-none absolute inset-0" />
      <div className="container-page relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="heading-gradient-light text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <CallClinicButton />
          <Link
            href="/contact"
            className="btn-glass !border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
          >
            Send an enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
