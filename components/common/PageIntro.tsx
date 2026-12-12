import type { ReactNode } from "react";

interface PageIntroProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export default function PageIntro({
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <section className="surface-light relative overflow-hidden border-b border-navy/5 pb-14 pt-28 sm:pb-18 sm:pt-32">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-ocean/10 blur-3xl" />
      <div className="container-page relative">
        <h1 className="heading-gradient max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}
