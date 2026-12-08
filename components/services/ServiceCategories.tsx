import ServiceCard from "@/components/services/ServiceCard";
import ServiceIcon from "@/components/common/ServiceIcon";
import { serviceCategories } from "@/lib/data";

export default function ServiceCategories() {
  return (
    <section className="section-shell">
      <div className="container-page">
        <nav aria-label="Service categories" className="flex flex-wrap gap-2">
          {serviceCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-full border border-ocean/15 bg-white/70 px-4 py-2 text-sm font-medium text-navy shadow-sm transition-colors hover:border-ocean/40 hover:bg-white"
            >
              {category.title}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-20">
          {serviceCategories.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="scroll-mt-28"
            >
              <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-ocean shadow-sm">
                    <ServiceIcon name={category.icon} className="h-5 w-5" />
                  </span>
                  <h2
                    id={`${category.id}-title`}
                    className="heading-gradient mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 sm:text-base">
                    {category.description}
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {category.services.length} services
                </span>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {category.services.map((service, index) => (
                  <ServiceCard
                    key={service.name}
                    service={service}
                    index={index}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
