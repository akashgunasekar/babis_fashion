import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function EditorialSection() {
  return (
    <section id="our-story" aria-labelledby="story-title"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_60%_25%,#803448,#501423_90%)] text-[#fff9ee] scroll-mt-24">
      <div className="mx-auto grid max-w-[1800px] items-center md:grid-cols-2">
        <div className="relative mr-[12%] aspect-[1.13] md:mr-[8%] md:aspect-auto md:h-full md:min-h-[clamp(520px,46vw,790px)]">
          <Image src="/images/editorial/brand-campaign.webp"
            alt="Ivory tailoring in afternoon light" fill sizes="(min-width:768px) 46vw, 88vw"
            className="object-cover object-top" />
          <Reveal className="absolute -right-[17%] bottom-[9%] w-[49%] md:-right-[16%] md:w-[47%]">
            <Link href="/categories?category=traditional" aria-label="Explore Traditional Wear"
              className="group block bg-[#fbf4e8] p-1.5 shadow-[0_18px_50px_#26050d50] md:p-2">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src="/images/editorial/about-traditional.webp" alt="Rose silk saree with a burgundy blouse"
                  fill sizes="(min-width:768px) 23vw, 44vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-[#fff9ee] text-[#591a2b] transition-colors group-hover:bg-[#591a2b] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>

        <div className="relative px-7 py-12 md:py-16 md:pr-[9%] md:pl-[16%]">
          <Reveal>
            <p className="flex items-center gap-4 text-[10px] uppercase tracking-[.28em] text-[#edcfad] lg:text-[12px]">
              <span className="h-px w-10 bg-current" />The House of Babi’s
            </p>
            <h2 id="story-title" className="font-editorial mt-6 text-[clamp(2.6rem,10vw,4.2rem)] leading-[1.08] tracking-[-.035em] md:text-[clamp(2.3rem,5vw,5.6rem)]">
              Fashion That<br />
              <em className="text-[#f3d6b7]">Feels Like You.</em>
            </h2>
            <p className="mt-6 max-w-[26em] text-[16px] font-light leading-[1.75] text-[#fff6eb]/90 lg:text-[18px]">
              A sharp ivory suit. A softly draped saree. At Babi’s, there’s room in your wardrobe for both.
            </p>
            <Link href="/about" className="group mt-8 inline-flex items-center gap-6 border-b border-[#edcfad]/60 pb-2 text-[11px] uppercase tracking-[.2em] hover:border-white">
              Discover our story
              <ArrowUpRight size={21} strokeWidth={1.4} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
