"use client";

import Image from "next/image";
import { InstagramIcon } from "@/components/ui/Icons";
import { INSTAGRAM_GALLERY } from "@/data/products";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { trackEvent } from "@/lib/analytics";

export function InstagramGallery() {
  if (!siteConfig.instagramUrl) return null;
  return (
    <section className="section-space bg-[var(--background)]">
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow={siteConfig.instagramHandle}
            heading={
              <>
                Wear It <span className="italic">Your Way.</span>
              </>
            }
            description="Discover more styles and inspiration on Instagram."
          />
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 lg:gap-5">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className={idx === 4 ? "hidden sm:block" : undefined}
            >
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("instagram_outbound_click", { source: "instagram_gallery" })
                }
                aria-label={`${item.caption} — view on Instagram`}
                className="group relative block aspect-[3/4] overflow-hidden bg-[#ECE6DC]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                  className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[#171512]/0 group-hover:bg-[#171512]/28 transition-colors duration-300 flex items-center justify-center">
                  <InstagramIcon
                    size={22}
                    strokeWidth={1.3}
                    className="text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 md:mt-12 text-center">
          <LinkButton
            href={siteConfig.instagramUrl}
            external
            variant="outline"
            size="md"
            onClick={() => trackEvent("instagram_outbound_click", { source: "instagram_cta" })}
          >
            <InstagramIcon size={16} strokeWidth={1.4} />
            <span>Follow Us on Instagram</span>
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
