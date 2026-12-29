"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Category } from "@/types/product";
import { CATEGORY_TABS } from "@/data/categories";
import { cn } from "@/lib/utils";

export type CategoryFilter = "all" | Category;
export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

interface ProductFiltersProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSize: string;
  onSizeChange: (size: string) => void;
  availableSizes: string[];
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  resultCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function ProductFilters({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  selectedSize,
  onSizeChange,
  availableSizes,
  sortBy,
  onSortChange,
  resultCount,
  hasActiveFilters,
  onClearFilters,
}: ProductFiltersProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="mb-10 md:mb-12">
      {/* Category Underline Tabs */}
      <div
        role="tablist"
        aria-label="Filter by collection"
        className="flex items-center justify-start md:justify-center gap-6 md:gap-12 border-b border-[var(--border)] overflow-x-auto"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(tab.id)}
              className={cn(
                "relative shrink-0 py-4 text-[12px] md:text-[13px] uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap",
                isActive
                  ? "text-[var(--foreground)]"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              )}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="category-tab-underline"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 bottom-[-1px] h-[1.5px] bg-[var(--accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex-1 md:w-72">
            <Search
              size={15}
              strokeWidth={1.5}
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            />
            <label htmlFor="catalogue-search" className="sr-only">
              Search products
            </label>
            <input
              id="catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search styles..."
              className="w-full min-h-[42px] border-b border-[var(--border)] bg-transparent pl-6 pr-6 text-[14px] text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--foreground)] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Mobile filter drawer button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="md:hidden inline-flex min-h-[42px] items-center gap-2 border border-[var(--border)] px-4 text-[11px] uppercase tracking-[0.16em] text-[var(--foreground)] hover:border-[var(--foreground)] cursor-pointer"
          >
            <SlidersHorizontal size={14} strokeWidth={1.5} />
            <span>Filter</span>
          </button>
        </div>

        {/* Desktop controls */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="size-filter"
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]"
            >
              Size
            </label>
            <select
              id="size-filter"
              value={selectedSize}
              onChange={(e) => onSizeChange(e.target.value)}
              className="min-h-[40px] border-b border-[var(--border)] bg-transparent pr-5 text-[13px] text-[var(--foreground)] focus:border-[var(--foreground)] focus:outline-none cursor-pointer"
            >
              <option value="all">All Sizes</option>
              {availableSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="sort-filter"
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]"
            >
              Sort
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[40px] border-b border-[var(--border)] bg-transparent pr-5 text-[13px] text-[var(--foreground)] focus:border-[var(--foreground)] focus:outline-none cursor-pointer"
            >
              <option value="featured">Curated</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] hover:text-[var(--foreground)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Result count */}
      <div className="mt-5 flex items-center justify-between text-[12px] text-[var(--muted)] font-light">
        <p aria-live="polite">
          Showing {resultCount} {resultCount === 1 ? "piece" : "pieces"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="md:hidden text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] underline underline-offset-4 cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Compact Mobile Filter Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-[65] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter and sort products"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-[#171512]/45"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 bg-[var(--surface)] border-t border-[var(--border)] px-5 py-6 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-[24px] text-[var(--foreground)]">
                  Filter & Sort
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-10 w-10 items-center justify-center text-[var(--foreground)] cursor-pointer"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <div>
                <p className="eyebrow text-[var(--muted)] mb-3">Size</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onSizeChange("all")}
                    className={cn(
                      "min-h-[42px] border px-4 text-[12px] tracking-[0.08em] cursor-pointer",
                      selectedSize === "all"
                        ? "border-[var(--foreground)] bg-[var(--foreground)] text-[#FAF7F2]"
                        : "border-[var(--border)] text-[var(--foreground)]"
                    )}
                  >
                    All
                  </button>
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSizeChange(size)}
                      className={cn(
                        "min-h-[42px] border px-4 text-[12px] tracking-[0.08em] cursor-pointer",
                        selectedSize === size
                          ? "border-[var(--foreground)] bg-[var(--foreground)] text-[#FAF7F2]"
                          : "border-[var(--border)] text-[var(--foreground)]"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="mobile-sort-select" className="block eyebrow text-[var(--muted)] mb-3">
                  Sort By
                </label>
                <select
                  id="mobile-sort-select"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as SortOption)}
                  className="w-full min-h-[46px] border border-[var(--border)] bg-transparent px-3.5 text-[14px] text-[var(--foreground)] focus:border-[var(--foreground)] focus:outline-none"
                >
                  <option value="featured">Curated</option>
                  <option value="newest">New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearFilters();
                      setDrawerOpen(false);
                    }}
                    className="flex-1 min-h-[48px] border border-[var(--foreground)] text-[12px] uppercase tracking-[0.18em] text-[var(--foreground)] cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="flex-1 min-h-[48px] bg-[var(--foreground)] text-[#FAF7F2] text-[12px] uppercase tracking-[0.18em] cursor-pointer"
                >
                  Apply ({resultCount})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
