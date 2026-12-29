"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { isWhatsAppConfigured } from "@/lib/whatsapp";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  X,
} from "lucide-react";
import type { Product } from "@/types/product";
import {
  cn,
  formatPrice,
  getCategoryLabel,
  getColorSwatch,
  getDiscountPercent,
} from "@/lib/utils";
import {
  buildWhatsAppUrl,
  formatWhatsAppOrderMessage,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
}

export function ProductQuickView({
  product,
  onClose,
  returnFocusTo,
}: ProductQuickViewProps) {
  return (
    <AnimatePresence>
      {product && (
        <QuickViewContent
          key={product.id}
          product={product}
          onClose={onClose}
          returnFocusTo={returnFocusTo}
        />
      )}
    </AnimatePresence>
  );
}

interface QuickViewContentProps {
  product: Product;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
}

function getInitialColor(product: Product): string {
  const uniqueColors = Array.from(new Set(product.variants.map((v) => v.color)));
  if (uniqueColors.length === 0) return "";
  if (uniqueColors.length === 1) {
    return product.variants.some((v) => v.color === uniqueColors[0] && v.available)
      ? uniqueColors[0]
      : "";
  }
  return (
    uniqueColors.find((c) => product.variants.some((v) => v.color === c && v.available)) ?? ""
  );
}

function getInitialSize(product: Product): string {
  const uniqueSizes = Array.from(new Set(product.variants.map((v) => v.size)));
  if (uniqueSizes.length === 1) {
    return product.variants.some((v) => v.size === uniqueSizes[0] && v.available)
      ? uniqueSizes[0]
      : "";
  }
  return "";
}

function QuickViewContent({ product, onClose, returnFocusTo }: QuickViewContentProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>(() => getInitialColor(product));
  const [selectedSize, setSelectedSize] = useState<string>(() => getInitialSize(product));
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>("");


  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const colors = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.color))),
    [product]
  );

  const sizes = useMemo(
    () => Array.from(new Set(product.variants.map((v) => v.size))),
    [product]
  );

  // Track view once per opened product
  useEffect(() => {
    trackEvent("product_view", {
      product_id: product.id,
      sku: product.sku,
      category: product.category,
      price: product.price,
    });
  }, [product]);

  // Body scroll lock, focus trap, Escape key & focus restore
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const focusTarget = returnFocusTo;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      focusTarget?.focus();
    };
  }, [onClose, returnFocusTo]);

  const isColorAvailable = (color: string) =>
    product.variants.some((v) => v.color === color && v.available);

  const isSizeAvailable = (size: string) => {
    if (selectedColor) {
      return product.variants.some(
        (v) => v.size === size && v.color === selectedColor && v.available
      );
    }
    return product.variants.some((v) => v.size === size && v.available);
  };

  const handleSelectColor = (color: string) => {
    if (!isColorAvailable(color)) return;
    setSelectedColor(color);
    setValidationError("");
    if (
      selectedSize &&
      !product.variants.some((v) => v.color === color && v.size === selectedSize && v.available)
    ) {
      setSelectedSize("");
    }
  };

  const handleSelectSize = (size: string) => {
    if (!isSizeAvailable(size)) return;
    setSelectedSize(size);
    setValidationError("");
  };

  const handleOrder = () => {
    if (!product.available || !isWhatsAppConfigured()) return;

    if (colors.length > 0 && !selectedColor) {
      setValidationError("Please select an available colour.");
      return;
    }

    if (sizes.length > 0 && !selectedSize) {
      setValidationError("Please select your size before ordering.");
      return;
    }

    const matchingVariant = product.variants.find(
      (v) =>
        (colors.length === 0 || v.color === selectedColor) &&
        (sizes.length === 0 || v.size === selectedSize) &&
        v.available
    );

    if (!matchingVariant) {
      setValidationError("This combination is currently unavailable.");
      return;
    }

    setValidationError("");

    const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || window.location.origin;
    const message = formatWhatsAppOrderMessage({
      productUrl: new URL("/products/" + product.slug, origin).href,
      productName: product.name,
      sku: product.sku,
      category: product.category,
      size: selectedSize || "Standard",
      color: selectedColor || "As Shown",
      quantity,
      unitPrice: product.price,
    });

    trackEvent("whatsapp_order_click", {
      product_id: product.id,
      sku: product.sku,
      category: product.category,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });

    const url = buildWhatsAppUrl(message);
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  const nextImage = () => {
    if (product.images.length <= 1) return;
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    if (product.images.length <= 1) return;
    setActiveImageIdx((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff < 0) nextImage();
      else prevImage();
    }
  };

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const total = product.price * quantity;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end md:items-center justify-center md:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#171512]/55 backdrop-blur-[2px]"
      />

      {/* Modal panel */}
      <motion.div
        ref={modalRef}
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.985 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex w-full max-w-[1040px] h-[95dvh] md:h-[min(90dvh,820px)] md:max-h-full md:grid-rows-[minmax(0,1fr)_auto] flex-col md:grid md:grid-cols-12 bg-[var(--surface)] border border-[var(--border)] overflow-hidden"
      >
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-3 top-3 md:right-5 md:top-5 z-20 inline-flex h-11 w-11 items-center justify-center bg-[#FAF7F2]/92 md:bg-white text-[var(--foreground)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          <X size={20} strokeWidth={1.45} />
        </button>

        {/* Scrollable mobile body wraps image + details; desktop splits left/right */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:contents">
          {/* Left Gallery */}
          <div className="md:col-span-6 md:row-span-2 md:min-h-0 bg-[#F3EFE9] flex flex-col">
            <div
              className="relative aspect-[3/4] w-full max-h-[58dvh] md:max-h-none md:aspect-auto md:flex-1 md:min-h-0 overflow-hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={product.images[activeImageIdx] || product.images[0]}
                alt={`${product.name} image ${activeImageIdx + 1}`}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 520px"
                className="object-cover object-top md:object-contain md:object-center"
              />

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#FAF7F2]/88 text-[var(--foreground)] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#FAF7F2]/88 text-[var(--foreground)] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={18} strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 p-3 md:p-4 bg-[var(--surface)] border-t border-[var(--border)]">
                {product.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-current={idx === activeImageIdx}
                    className={cn(
                      "relative h-16 w-12 overflow-hidden border transition-colors cursor-pointer",
                      idx === activeImageIdx
                        ? "border-[var(--foreground)]"
                        : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image src={src} alt="" fill sizes="48px" className="object-cover object-top md:object-contain md:object-center" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details */}
          <div className="md:col-span-6 md:min-h-0 md:overflow-y-auto overscroll-contain px-5 py-6 md:px-7 md:pt-9 lg:px-9">
            <div className="flex items-center justify-between gap-4 pr-10 md:pr-12">
              <p className="eyebrow text-[var(--accent)]">{getCategoryLabel(product.category)}</p>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Code: {product.sku}
              </span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-3 font-editorial text-[26px] md:text-[32px] leading-[1.15] text-[var(--foreground)]"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-[20px] md:text-[22px] font-normal text-[var(--foreground)]">
                {formatPrice(product.price)}
              </span>
              {discount !== null && product.originalPrice && (
                <>
                  <span className="text-[14px] text-[var(--muted)] line-through font-light">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                    {discount}% Off
                  </span>
                </>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <span
                className={cn(
                  "inline-block h-2 w-2 rounded-full",
                  product.available ? "bg-[var(--whatsapp)]" : "bg-[var(--muted)]"
                )}
              />
              <span className="text-[12px] tracking-[0.08em] text-[var(--muted)]">
                {!isWhatsAppConfigured() ? "WhatsApp unavailable" : product.available ? "Available to order" : "Currently unavailable"}
              </span>
            </div>

            <p className="mt-5 text-[14px] md:text-[15px] leading-[1.7] text-[var(--muted)] font-light border-b border-[var(--border)] pb-6">
              {product.description}
            </p>

            {/* Color Selection */}
            {colors.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)]">
                    Colour
                  </span>
                  {selectedColor && (
                    <span className="text-[12px] text-[var(--muted)]">{selectedColor}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {colors.map((color) => {
                    const avail = isColorAvailable(color);
                    const selected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        disabled={!avail}
                        onClick={() => handleSelectColor(color)}
                        aria-pressed={selected}
                        className={cn(
                          "inline-flex min-h-[42px] items-center gap-2.5 border px-3.5 text-[12px] transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                          selected
                            ? "border-[var(--foreground)] bg-[#FAF7F2] text-[var(--foreground)]"
                            : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--foreground)]/50"
                        )}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#171512]/20"
                          style={{ backgroundColor: getColorSwatch(color) }}
                        />
                        <span className={cn(!avail && "line-through")}>{color}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {sizes.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)]">
                    Size
                  </span>
                  {selectedSize && (
                    <span className="text-[12px] text-[var(--muted)]">
                      Selected: {selectedSize}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const avail = isSizeAvailable(size);
                    const selected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!avail}
                        onClick={() => handleSelectSize(size)}
                        aria-pressed={selected}
                        className={cn(
                          "min-h-[44px] min-w-[56px] border px-4 text-[12px] tracking-[0.08em] transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through",
                          selected
                            ? "border-[var(--foreground)] bg-[var(--foreground)] text-[#FAF7F2]"
                            : "border-[var(--border)] text-[var(--foreground)] hover:border-[var(--foreground)]"
                        )}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Total */}
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-2">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    disabled={!product.available || quantity <= 1}
                    className="inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] hover:bg-[#FAF7F2] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus size={14} strokeWidth={1.5} />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-10 text-center text-[14px] tabular-nums text-[var(--foreground)]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    disabled={!product.available || quantity >= 10}
                    className="inline-flex h-11 w-11 items-center justify-center text-[var(--foreground)] hover:bg-[#FAF7F2] disabled:opacity-35 cursor-pointer"
                  >
                    <Plus size={14} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] mb-1">
                  Product Total
                </span>
                <span className="font-editorial text-[24px] text-[var(--foreground)] tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Keep the order action visible while the details scroll. */}
        <div className="md:col-span-6 md:col-start-7 md:row-start-2 shrink-0 border-t border-[var(--border)] bg-[var(--surface)] px-5 md:px-7 lg:px-9 py-3.5">
          {validationError && (
            <p role="alert" className="mb-2 flex items-center gap-2 text-[13px] text-[var(--accent)]">
              <AlertCircle size={15} strokeWidth={1.6} />
              {validationError}
            </p>
          )}
          <button
            type="button"
            disabled={!product.available || !isWhatsAppConfigured()}
            onClick={handleOrder}
            className="flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[var(--whatsapp)] text-white text-[11px] uppercase tracking-[0.09em] transition-colors hover:bg-[#126D3C] disabled:opacity-45 cursor-pointer"
          >
            <Image src={product.images[0]} width={28} height={36} alt="" className="h-9 w-7 rounded-sm object-cover" />
            <FaWhatsapp size={21} />
            <span>
              {isWhatsAppConfigured() ? "Order on WhatsApp" : "WhatsApp unavailable"} · {formatPrice(total)}
            </span>
          </button>
          <p className="mt-2 text-center text-xs text-[var(--muted)]">
            Review your order in WhatsApp and tap Send.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
