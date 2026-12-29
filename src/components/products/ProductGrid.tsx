"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductQuickView } from "@/components/products/ProductQuickView";

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  onClearFilters?: () => void;
  priorityCount?: number;
}

export function ProductGrid({
  products,
  emptyMessage = "No styles match your current selection.",
  onClearFilters,
  priorityCount = 0,
}: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const handleQuickView = (product: Product, triggerEl: HTMLElement | null) => {
    setReturnFocusEl(triggerEl);
    setSelectedProduct(product);
  };

  if (products.length === 0) {
    return (
      <div className="border-y border-[var(--border)] py-20 text-center">
        <p className="font-editorial text-[26px] md:text-[30px] text-[var(--foreground)]">
          Nothing Found
        </p>
        <p className="mt-3 text-[15px] text-[var(--muted)] font-light max-w-md mx-auto">
          {emptyMessage}
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-[var(--foreground)] px-7 text-[11px] uppercase tracking-[0.2em] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[#FAF7F2] transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-12 lg:gap-x-7 lg:gap-y-14">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={handleQuickView}
            priority={index < priorityCount}
          />
        ))}
      </div>

      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        returnFocusTo={returnFocusEl}
      />
    </>
  );
}
