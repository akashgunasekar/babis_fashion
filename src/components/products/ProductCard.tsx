"use client";

import { useRef } from "react";
import Image from "next/image";
import { Eye } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice, getCategoryLabel } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, triggerEl: HTMLElement | null) => void;
  priority?: boolean;
}

export function ProductCard({ product, onQuickView, priority = false }: ProductCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];
  const hasDiscount =
    typeof product.originalPrice === "number" && product.originalPrice > product.price;

  return (
    <article className="group flex flex-col">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onQuickView(product, buttonRef.current)}
        aria-label={`Quick view ${product.name}`}
        className="relative block w-full text-left cursor-pointer transition-transform duration-300 ease-out group-hover:-translate-y-[3px] focus-visible:outline-offset-4"
      >
        {/* 3:4 Portrait image frame */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2]">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />

          {secondaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
              className="hidden md:block object-cover object-top opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-[1.035]"
            />
          )}

          {/* Minimal badge */}
          {product.isNew && product.available && (
            <span className="absolute left-3 top-3 bg-[#FAF7F2]/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)]">
              New Arrival
            </span>
          )}
          {!product.available && (
            <span className="absolute left-3 top-3 bg-[#171512]/88 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FAF7F2]">
              Unavailable
            </span>
          )}

          {/* Subtle desktop Quick View hover bar */}
          <span className="gala-badge" aria-hidden="true">✦ 2027</span>
          <div className="hidden md:flex absolute inset-x-0 bottom-0 translate-y-full items-center justify-center gap-2 bg-[#FAF7F2]/95 py-3 text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] border-t border-[var(--border)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
            <Eye size={14} strokeWidth={1.4} />
            <span>Quick View</span>
          </div>
        </div>

        {/* Clean editorial caption */}
        <div className="pt-3.5 md:pt-4 space-y-1">
          <p className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
            {getCategoryLabel(product.category)}
          </p>
          <h3 className="text-[14px] md:text-[16px] leading-[1.35] font-normal text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2.5 pt-0.5">
            <span className="text-[14px] md:text-[15px] font-normal text-[var(--foreground)]">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-[12px] md:text-[13px] text-[var(--muted)] line-through font-light">
                {formatPrice(product.originalPrice!)}
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
}
