"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton() {
  const pathname = usePathname();
  const [heroVisible, setHeroVisible] = useState(true);
  useEffect(() => {
    const hero = document.getElementById("collection-heroes");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);
  const whatsappUrl = buildGeneralWhatsAppUrl();

  if (!whatsappUrl) return null;
  return (
    <div className={`fixed bottom-5 right-5 z-40 md:bottom-7 md:right-7 ${pathname === "/" && heroVisible ? "hidden" : ""}`}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_order_click", { source: "floating_button" })}
          aria-label="Chat with Babi's Fashion on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white shadow-[0_6px_20px_rgba(23,21,18,0.16)] transition-all duration-300 hover:bg-[#126D3C] hover:-translate-y-0.5 md:h-[52px] md:w-auto md:px-5 md:gap-2.5"
        >
          <FaWhatsapp size={24} />
          <span className="hidden md:inline text-[11px] uppercase tracking-[0.18em] font-normal">
            WhatsApp
          </span>
        </a>
    </div>
  );
}
