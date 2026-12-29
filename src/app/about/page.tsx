import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the philosophy behind Babi’s Fashion — bringing together contemporary Western fashion and timeless Indian traditional style.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Babi’s Fashion",
    description:
      "A celebration of individuality, confidence, and timeless style across Western and Traditional fashion.",
    images: ["/images/editorial/about-hero.webp"],
  },
};

const VALUES = [
  {
    number: "01",
    title: "Individuality",
    description:
      "Style is personal. Every piece is selected to adapt to your mood, presence, and way of wearing it.",
  },
  {
    number: "02",
    title: "Thoughtful Style",
    description:
      "Clean lines, refined fabrics, and understated detailing over fleeting trends or excess ornamentation.",
  },
  {
    number: "03",
    title: "Timeless Elegance",
    description:
      "Silhouettes conceived to feel just as effortless seasons from now as the day you first wear them.",
  },
  {
    number: "04",
    title: "Personal Customer Experience",
    description:
      "Direct, attentive assistance through WhatsApp so choosing your piece feels calm and unhurried.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-[#EAE2D6]">
        <div className="relative min-h-[420px] md:min-h-[520px] lg:min-h-[600px] flex items-center">
          <Image
            src="/images/editorial/about-hero.webp"
            alt="Babi's Fashion editorial studio representing modern Western tailoring and traditional silk drapery"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_20%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_50%_50%,rgba(250,247,242,0.78)_0%,rgba(250,247,242,0.42)_65%,rgba(250,247,242,0.18)_100%)]"
          />

          <div className="editorial-container relative z-10 text-center py-16">
            <p className="eyebrow text-[var(--accent)] mb-4">Our Story</p>
            <h1 className="heading-page text-[var(--foreground)]">
              More Than <span className="italic">Fashion.</span>
            </h1>
            <p className="mt-5 mx-auto max-w-xl text-[15px] md:text-[17px] leading-[1.7] text-[#35302B] font-light">
              A celebration of individuality, confidence and timeless style.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-space bg-[var(--background)]">
        <div className="editorial-container">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-[var(--accent)] mb-4">Brand Beginning</p>
            <h2 className="heading-section text-[var(--foreground)]">
              The Beginning of <span className="italic">Babi’s Fashion.</span>
            </h2>
            <div className="mt-8 space-y-5 text-[15px] md:text-[17px] leading-[1.85] text-[var(--muted)] font-light">
              <p>
                Babi’s Fashion was created with a simple belief: modern wardrobes rarely live in a
                single world. Some days call for the crisp ease of contemporary Western tailoring;
                other moments invite the grace, texture, and quiet beauty of Indian traditional
                drapes.
              </p>
              <p>
                By uniting both collections under one thoughtful aesthetic, Babi’s Fashion offers a
                curated destination where silhouettes feel refined, approachable, and deeply true to
                the woman wearing them.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand Philosophy Split */}
      <section className="bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="editorial-container section-space">
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy"
              heading={
                <>
                  Two Worlds. <span className="italic">One Identity.</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Western */}
            <Reveal>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE6DC]">
                <Image
                  src="/images/collections/western-collection.webp"
                  alt="Contemporary Western wear silhouette in warm sunlit plaster studio"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-6 md:mt-8 max-w-md">
                <p className="eyebrow text-[var(--accent)] mb-2">Modern Edit</p>
                <h3 className="heading-collection text-[var(--foreground)]">Western Wear</h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[var(--muted)] font-light">
                  Architectural cuts, fluid fabrics, and understated tones designed to move
                  seamlessly through everyday dressing, dinners, and evenings out.
                </p>
              </div>
            </Reveal>

            {/* Traditional */}
            <Reveal delay={0.12} className="lg:mt-16">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE6DC]">
                <Image
                  src="/images/collections/traditional-collection.webp"
                  alt="Timeless Indian traditional silk saree with muted gold and burgundy woven border"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-6 md:mt-8 max-w-md">
                <p className="eyebrow text-[var(--accent)] mb-2">Heritage Edit</p>
                <h3 className="heading-collection text-[var(--foreground)]">Traditional Wear</h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[var(--muted)] font-light">
                  Luminous weaves, restrained zari borders, and classic Indian drapery reinterpreted
                  with calm elegance for celebrations and intimate gatherings.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="section-space bg-[var(--background)]">
        <div className="editorial-container">
          <Reveal>
            <SectionHeading
              eyebrow="What Guides Us"
              heading={
                <>
                  Quiet Principles. <span className="italic">Lasting Style.</span>
                </>
              }
            />
          </Reveal>

          <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {VALUES.map((value, idx) => (
              <Reveal key={value.title} delay={idx * 0.06}>
                <div className="border-t border-[var(--border)] pt-6">
                  <span className="text-[11px] tracking-[0.2em] text-[var(--accent)]">
                    {value.number}
                  </span>
                  <h3 className="mt-3 font-editorial text-[24px] md:text-[26px] text-[var(--foreground)] leading-[1.2]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[14px] md:text-[15px] leading-[1.7] text-[var(--muted)] font-light">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#782D40] text-[#FAF7F2] py-20 md:py-28">
        <div className="editorial-container text-center">
          <Reveal className="mx-auto max-w-2xl">
            <p className="eyebrow text-[#E5D5C0] mb-4">Explore</p>
            <h2 className="heading-section text-[#FAF7F2]">
              Find the Style That Feels <span className="italic">Like You.</span>
            </h2>
            <div className="mt-9">
              <LinkButton href="/categories" variant="light" size="lg">
                Explore Our Collections
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
