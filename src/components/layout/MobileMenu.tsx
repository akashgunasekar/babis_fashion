"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { useEffect, useRef, type RefObject } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buildGeneralWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ open, onClose, returnFocusRef }: MobileMenuProps) {
  const pathname = usePathname();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const whatsappUrl = buildGeneralWhatsAppUrl();
  const configured = isWhatsAppConfigured();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    const triggerEl = returnFocusRef?.current;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKeyDown);
      triggerEl?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171512]/45"
          />

          {/* Slide-in drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-[min(86vw,360px)] flex-col bg-[var(--background)] border-r border-[var(--border)] overflow-y-auto"
          >
            <div className="flex items-center justify-between px-5 h-[72px] border-b border-[var(--border)]">
              <Image
                src="/images/brand/new_dark_logo.png"
                alt="Babi's Fashion"
                width={434}
                height={145}
                className="h-[40px] w-auto object-contain"
              />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <X size={21} strokeWidth={1.4} />
              </button>
            </div>

            <nav aria-label="Mobile primary navigation" className="flex-1 px-6 py-8">
              <ul className="space-y-1">
                {siteConfig.navLinks.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={cn(
                          "block py-3.5 font-editorial text-[28px] leading-[1.2] transition-colors",
                          active
                            ? "text-[var(--accent)] italic"
                            : "text-[var(--foreground)] hover:text-[var(--accent)]"
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 pt-7 border-t border-[var(--border)]">
                <p className="eyebrow text-[var(--muted)] mb-4">Collections</p>
                <ul className="space-y-2.5">
                  {siteConfig.categoryDropdown.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => {
                          onClose();
                          trackEvent("category_select", {
                            category: item.label,
                            source: "mobile_menu",
                          });
                        }}
                        className="inline-flex min-h-[40px] items-center text-[13px] tracking-[0.16em] uppercase text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="px-6 py-6 border-t border-[var(--border)] bg-[var(--surface)] space-y-3">
              {configured && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_order_click", { source: "mobile_menu" })}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[var(--whatsapp)] text-white text-[12px] tracking-[0.18em] uppercase transition-colors hover:bg-[#126D3C]"
                >
                  <FaWhatsapp size={21} />
                  <span>WhatsApp Us</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[var(--whatsapp)] text-white text-[12px] tracking-[0.18em] uppercase transition-colors hover:bg-[#126D3C]"
                >
                  <FaWhatsapp size={21} />
                  <span>Contact us</span>
                </Link>
              )}

              {siteConfig.instagramUrl && <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("instagram_outbound_click", { source: "mobile_menu" })}
                className="flex min-h-[46px] w-full items-center justify-center gap-2.5 border border-[var(--foreground)]/30 text-[var(--foreground)] text-[12px] tracking-[0.18em] uppercase hover:border-[var(--foreground)] transition-colors"
              >
                <InstagramIcon size={16} strokeWidth={1.45} />
                <span>Follow on Instagram</span>
              </a>}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
