"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageOff,
  X,
} from "lucide-react";
import {
  localGalleryFilters,
  localGalleryImages,
  type LocalGalleryFilter,
  type LocalGalleryImage,
} from "@/lib/gallery-local";

function GalleryTile({
  image,
  index,
  reducedMotion,
  onOpen,
}: {
  image: LocalGalleryImage;
  index: number;
  reducedMotion: boolean;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`View larger image: ${image.title}`}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-sky-100/70 via-white/60 to-mist/80 text-left shadow-[0_20px_50px_-35px_rgba(6,34,58,0.8)] transition-all duration-500 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_32px_60px_-32px_rgba(6,34,58,0.55)] focus-visible:outline-ocean"
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.85),transparent_60%)]" />

      {failed ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-400">
          <ImageOff className="h-8 w-8" strokeWidth={1.4} aria-hidden="true" />
          <span className="text-xs font-medium">Image unavailable</span>
        </span>
      ) : (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setFailed(true)}
          className="relative h-full w-full object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}

      {!failed ? (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
      ) : null}

      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <span>
          <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-sky-200">
            {image.category}
          </span>
          <span className="mt-1 block text-base font-semibold text-white drop-shadow">
            {image.title}
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </motion.button>
  );
}

function LightboxImage({ image }: { image: LocalGalleryImage }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex min-h-[16rem] flex-col items-center justify-center gap-3 text-slate-400">
        <ImageOff className="h-10 w-10" strokeWidth={1.4} aria-hidden="true" />
        <p className="text-sm">This image is unavailable.</p>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes="90vw"
      onError={() => setFailed(true)}
      className="h-auto max-h-[70vh] w-full rounded-xl object-contain shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
    />
  );
}

export default function GalleryGrid() {
  const [filter, setFilter] = useState<LocalGalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const visible =
    filter === "All"
      ? localGalleryImages
      : localGalleryImages.filter((image) => image.category === filter);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (direction: number) => {
      setActiveIndex((current) =>
        current === null
          ? null
          : (current + direction + visible.length) % visible.length,
      );
    },
    [visible.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, step]);

  const active = activeIndex === null ? null : visible[activeIndex];

  return (
    <section className="section-shell">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            {visible.length} clinic {visible.length === 1 ? "photograph" : "photographs"}
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter gallery photographs"
          >
            {localGalleryFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setFilter(item);
                  setActiveIndex(null);
                }}
                aria-pressed={filter === item}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  filter === item
                    ? "border-ocean bg-ocean text-white shadow-[0_10px_25px_-12px_rgba(23,134,189,0.8)]"
                    : "border-slate-200 bg-white/70 text-navy hover:border-ocean/40"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((image, index) => (
            <GalleryTile
              key={image.id}
              image={image}
              index={index}
              reducedMotion={reducedMotion}
              onOpen={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <AnimatePresence>
          {active ? (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              role="dialog"
              aria-modal="true"
              aria-label={`Enlarged view: ${active.title}`}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-[#04121f]/90 p-4 backdrop-blur-xl sm:p-10"
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close image viewer"
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div
                onClick={(event) => event.stopPropagation()}
                className="flex w-full max-w-5xl flex-col items-center"
              >
                <div className="flex min-h-[16rem] w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-3 sm:p-5">
                  <LightboxImage key={active.id} image={active} />
                </div>
                <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-slate-300">
                  <div>
                    <p className="font-semibold text-white">{active.title}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Speciality Dental Clinic · {active.category}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="text-xs font-medium text-slate-400">
                      {(activeIndex ?? 0) + 1} / {visible.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous image"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next image"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
