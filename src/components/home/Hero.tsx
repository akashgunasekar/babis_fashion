"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const campaigns = [
  { category: "western", title: "Western", alt: "Charcoal pinstripe tailoring in a limestone courtyard" },
  { category: "traditional", title: "Traditional", alt: "Peacock teal saree with antique gold brocade" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setActive(index => (index + 1) % campaigns.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [running]);

  function select(index: number) {
    setActive(index);
  }

  return (
    <section ref={hero} id="collection-heroes" aria-label="Shop by collection" aria-roledescription="carousel"
      className="campaign relative isolate h-[clamp(500px,82svh,820px)] overflow-hidden bg-stone-900 text-white md:h-[clamp(440px,46vw,82svh)] touch-pan-y"
      onKeyDown={event => {
        if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
          event.preventDefault();
          select(1 - active);
          hero.current?.querySelector<HTMLButtonElement>("[data-slide-control]")?.focus({preventScroll:true});
        }
      }}
      onTouchStart={event => {
        const {clientX,clientY} = event.touches[0];
        touch.current = [clientX,clientY];
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const {clientX,clientY} = event.changedTouches[0];
        const dx = Math.abs(clientX - touch.current[0]);
        if (dx > 50 && dx > Math.abs(clientY - touch.current[1])) select(1 - active);
        touch.current = null;
      }}>
      <h1 className="sr-only">Babi’s Fashion · Western and Traditional Wear</h1>
      {campaigns.map(({category,title,alt}, i) => (
        <div key={category} aria-hidden={i !== active} inert={i !== active}
          className="campaign-slide absolute inset-0" data-active={active === i}>
          <picture className="absolute inset-0">
            <source media="(min-width: 768px)" srcSet={`/images/hero/${category}-wide.webp`} />
            <Image src={`/images/hero/${category}.webp`} alt={alt} fill unoptimized loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"} className="object-cover object-top md:object-[74%_top]" />
          </picture>
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/15 to-transparent md:bg-linear-to-r md:from-black/50 md:via-black/10" />
          <div className="campaign-copy absolute inset-x-[7%] bottom-24 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
            <p className="mb-4 text-[11px] uppercase tracking-[.32em]">Babi’s Fashion · The Edit</p>
            <h2 className="font-editorial text-[clamp(2.45rem,10vw,4rem)] leading-[1.05] md:text-[clamp(3rem,6.5vw,7.5rem)]">
              {title} <em>Wear</em>
            </h2>
            <Link href={`/categories?category=${category}`}
              className="group mt-7 inline-flex min-h-12 items-center gap-5 bg-[#faf7f2] px-6 text-[11px] uppercase tracking-[.19em] text-[#171512] transition-colors duration-300 hover:bg-[#782d40] hover:text-white">
              Shop {title} <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
            </Link>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-[7%] bottom-5 flex items-center justify-between md:bottom-8">
        <div className="flex items-center gap-3">
          <span className="text-xs tracking-widest" aria-live={running ? "off" : "polite"}>0{active+1} / 02</span>
          {campaigns.map(({title},i) => (
            <button type="button" data-slide-control key={title} aria-label={`Show ${title} Wear`} aria-pressed={active === i}
              onClick={() => select(i)} className="group grid h-11 w-11 cursor-pointer items-center">
              <span className="h-0.5 bg-white/40 transition-colors group-hover:bg-white group-aria-pressed:bg-white"/>
            </button>
          ))}
        </div>
        <div className="flex gap-1 md:gap-3">
          <button type="button" className="campaign-control" aria-label={running ? "Pause slideshow" : "Play slideshow"} onClick={() => setRunning(value => !value)}>
            {running ? <Pause size={16}/> : <Play size={16}/>}
          </button>
          <button type="button" className="campaign-control" aria-label="Previous collection" onClick={() => select(1-active)}><ArrowLeft size={18}/></button>
          <button type="button" className="campaign-control" aria-label="Next collection" onClick={() => select(1-active)}><ArrowRight size={18}/></button>
        </div>
      </div>
    </section>
  );
}
