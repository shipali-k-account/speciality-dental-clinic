import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { localGalleryImages } from "@/lib/gallery-local";

export default function GalleryPreview() {
  return (
    <section className="section-shell relative overflow-hidden bg-mist/45">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Gallery"
            title={
              <>
                A closer look at
                <br className="hidden sm:block" /> our clinic
              </>
            }
            description="A glimpse of our treatment rooms, equipment and the people who care for you."
          />
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
          >
            View Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {localGalleryImages.slice(0, 3).map((image) => (
            <Link
              key={image.id}
              href="/gallery"
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/80 bg-white/60 shadow-[0_20px_50px_-35px_rgba(6,34,58,0.8)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_32px_60px_-32px_rgba(6,34,58,0.55)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5">
                <span className="text-base font-semibold text-white drop-shadow">
                  {image.title}
                </span>
                <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
