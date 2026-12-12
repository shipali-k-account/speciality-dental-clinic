export default function PageLoading() {
  return (
    <main id="main" className="flex-1" aria-busy="true">
      <section className="surface-light relative overflow-hidden border-b border-navy/5 pb-14 pt-28 sm:pb-18 sm:pt-32">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative animate-pulse">
          <div className="h-6 w-28 rounded-full bg-ocean/10" />
          <div className="mt-6 h-10 w-3/4 max-w-2xl rounded-2xl bg-navy/10 sm:h-12" />
          <div className="mt-6 h-4 w-full max-w-xl rounded-full bg-navy/5" />
          <div className="mt-2 h-4 w-2/3 max-w-md rounded-full bg-navy/5" />
        </div>
      </section>

      <section className="section-shell">
        <div className="container-page animate-pulse">
          <div className="h-5 w-40 rounded-full bg-navy/10" />
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/80 bg-white/60 p-6 shadow-[0_20px_50px_-40px_rgba(6,34,58,0.7)]"
              >
                <div className="h-11 w-11 rounded-xl bg-ocean/10" />
                <div className="mt-5 h-4 w-2/3 rounded-full bg-navy/10" />
                <div className="mt-3 h-3 w-full rounded-full bg-navy/5" />
                <div className="mt-2 h-3 w-5/6 rounded-full bg-navy/5" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
