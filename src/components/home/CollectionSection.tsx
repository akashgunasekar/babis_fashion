"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { trackEvent } from "@/lib/analytics";

export function CollectionSection() {
  return (
    <section
      id="collections"
      className="section-space bg-[var(--background)] scroll-mt-20"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Find Your Style"
            heading={
              <>
                Two Worlds. <span className="italic">Endless Style.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.1}>
              <Link
                href={category.href}
                onClick={() =>
                  trackEvent("category_select", {
                    category: category.id,
                    source: "home_collections",
                  })
                }
                className="group block focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE6DC]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.038]"
                  />
                  {/* Subtle gradient base for quiet editorial depth */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#171512]/72 via-[#171512]/28 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-9 lg:p-11 text-[#FAF7F2]">
                    <p className="eyebrow text-[#E5D5C0] mb-2">{category.eyebrow}</p>
                    <h3 className="heading-collection text-[#FAF7F2]">{category.title}</h3>
                    <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.6] text-[#FAF7F2]/85 font-light max-w-sm">
                      {category.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] md:text-[12px] uppercase tracking-[0.22em] text-[#FAF7F2] border-b border-[#FAF7F2]/55 pb-1 group-hover:border-[#FAF7F2] transition-colors">
                      <span>{category.ctaLabel}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.4}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
