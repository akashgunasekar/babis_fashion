import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CatalogueView } from "@/components/categories/CatalogueView";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Babi’s Fashion collections — contemporary Western wear and timeless Indian traditional silhouettes curated for effortless style.",
  alternates: {
    canonical: "/categories",
  },
  openGraph: {
    title: "Collections | Babi’s Fashion",
    description:
      "Explore contemporary Western styles and timeless Indian traditional fashion.",
    images: ["/images/editorial/categories-banner.webp"],
  },
};

export default function CategoriesPage() {
  return (
    <>
      {/* Editorial Page Hero */}
      <section className="relative w-full overflow-hidden bg-[#EAE2D6]">
        <div className="relative min-h-[340px] md:min-h-[420px] lg:min-h-[460px] w-full flex items-center">
          <Image
            src="/images/editorial/categories-banner.webp"
            alt="Minimalist brass garment rail holding ivory linen blazer, champagne silk slip dress, and folded burgundy zari silk drape in a warm sunlit room"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right md:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 to-[#FAF7F2]/25 md:to-transparent"
          />

          <div className="editorial-container relative z-10 py-14 md:py-20">
            <div className="max-w-xl">
              <p className="eyebrow text-[var(--accent)] mb-3.5">The Babi’s Edit</p>
              <h1 className="heading-page text-[var(--foreground)]">
                Find Your <span className="italic">Signature Style.</span>
              </h1>
              <p className="mt-4 md:mt-5 text-[15px] md:text-[17px] leading-[1.7] text-[#3B352F] font-light max-w-md">
                Explore contemporary Western styles and timeless traditional fashion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue & Filters */}
      <section className="bg-[var(--background)] min-h-[50vh]">
        <Suspense
          fallback={
            <div className="editorial-container py-20 text-center text-[14px] text-[var(--muted)]">
              Loading collection...
            </div>
          }
        >
          <CatalogueView />
        </Suspense>
      </section>
    </>
  );
}
