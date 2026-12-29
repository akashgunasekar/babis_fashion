"use client";

import { FaWhatsapp } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { buildGeneralWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const year = new Date().getFullYear();
  const configured = isWhatsAppConfigured();
  const whatsappUrl = buildGeneralWhatsAppUrl();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#171512] text-[#FAF7F2] border-t border-[#2A2622]">
      <div className="editorial-container py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Babi's Fashion Home" className="inline-block">
              <Image
                src="/images/brand/new_light_logo.png"
                alt="Babi's Fashion"
                width={434}
                height={145}
                className="h-[48px] w-auto md:h-[56px] object-contain"
              />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.75] text-[#FAF7F2]/70 font-light">
              A contemporary women’s fashion label uniting modern Western silhouettes with timeless
              Indian traditional artistry.
            </p>
            <p className="mt-5 font-editorial italic text-[19px] text-[#C2A88B]">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-[#C2A88B] mb-5">Explore</h3>
            <ul className="space-y-3">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors inline-flex min-h-[32px] items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow text-[#C2A88B] mb-5">Collections</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/categories?category=western"
                  onClick={() =>
                    trackEvent("category_select", { category: "western", source: "footer" })
                  }
                  className="text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors inline-flex min-h-[32px] items-center"
                >
                  Western Wear
                </Link>
              </li>
              <li>
                <Link
                  href="/categories?category=traditional"
                  onClick={() =>
                    trackEvent("category_select", { category: "traditional", source: "footer" })
                  }
                  className="text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors inline-flex min-h-[32px] items-center"
                >
                  Traditional Wear
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors inline-flex min-h-[32px] items-center"
                >
                  All Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow text-[#C2A88B] mb-5">Connect</h3>
            <ul className="space-y-3.5">
              <li>
                {configured && whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_order_click", { source: "footer" })}
                    className="inline-flex items-center gap-2.5 text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors"
                  >
                    <FaWhatsapp size={16} className="text-[#C2A88B]" />
                    <span>WhatsApp Concierge</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors"
                  >
                    <FaWhatsapp size={16} className="text-[#C2A88B]" />
                    <span>Contact us</span>
                  </Link>
                )}
              </li>
              {siteConfig.instagramUrl && (<li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("instagram_outbound_click", { source: "footer" })}
                  className="inline-flex items-center gap-2.5 text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors"
                >
                  <InstagramIcon size={16} strokeWidth={1.5} className="text-[#C2A88B]" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </li>)}
              {siteConfig.email && (<li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 text-[14px] text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors"
                >
                  <Mail size={16} strokeWidth={1.5} className="text-[#C2A88B]" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>)}
            </ul>
          </div>
        </div>

        <nav aria-label="Store policies" className="mt-10 flex flex-wrap gap-6 text-sm">
          <Link href="/shipping">Shipping</Link>
          <Link href="/returns">Returns &amp; exchanges</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <div className="mt-14 pt-8 border-t border-[#FAF7F2]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] tracking-[0.06em] text-[#FAF7F2]/55 font-light">
            © {year} {siteConfig.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#FAF7F2]/70 hover:text-[#C2A88B] transition-colors py-1.5 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </footer>
  );
}
