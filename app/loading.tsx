export default function Loading() {
  return (
    <main id="main" className="flex-1" aria-busy="true">
      <section className="surface-light relative flex min-h-[46rem] items-center overflow-hidden border-b border-navy/5 pb-20 pt-28 sm:pt-32">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-page relative grid animate-pulse items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="h-6 w-48 rounded-full bg-ocean/10" />
            <div className="mt-6 h-12 w-full max-w-xl rounded-2xl bg-navy/10" />
            <div className="mt-3 h-12 w-3/4 max-w-md rounded-2xl bg-navy/10" />
            <div className="mt-7 h-4 w-full max-w-lg rounded-full bg-navy/5" />
            <div className="mt-2 h-4 w-2/3 max-w-sm rounded-full bg-navy/5" />
            <div className="mt-9 flex gap-3">
              <div className="h-11 w-40 rounded-full bg-ocean/15" />
              <div className="h-11 w-40 rounded-full bg-navy/10" />
            </div>
          </div>
          <div className="mx-auto h-[22rem] w-full max-w-[34rem] rounded-full bg-ocean/5 sm:h-[30rem]" />
        </div>
      </section>

      <section className="section-shell">
        <div className="container-page animate-pulse">
          <div className="h-5 w-40 rounded-full bg-navy/10" />
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-52 rounded-3xl border border-white/80 bg-white/60"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
