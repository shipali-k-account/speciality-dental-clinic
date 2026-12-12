export default function Loading() {
  return (
    <main id="main" className="flex-1">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div className="container-page w-full max-w-lg">
          <div
            role="status"
            aria-label="Loading"
            className="animate-pulse rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8"
          >
            <div className="h-4 w-1/3 rounded-full bg-navy/10" />
            <div className="mt-7 space-y-4">
              <div className="h-11 rounded-xl bg-navy/5" />
              <div className="h-11 rounded-xl bg-navy/5" />
              <div className="h-11 rounded-xl bg-navy/5" />
              <div className="h-11 rounded-xl bg-navy/5" />
              <div className="h-11 rounded-full bg-ocean/20" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
