"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ALL_SIZES, PRODUCTS } from "@/data/products";
import {
  ProductFilters,
  type CategoryFilter,
  type SortOption,
} from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { trackEvent } from "@/lib/analytics";

function parseCategory(value: string | null): CategoryFilter {
  if (value === "western" || value === "traditional") {
    return value;
  }
  return "all";
}

export function CatalogueView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Single source of truth derived directly from URL query parameters
  const activeCategory = parseCategory(searchParams.get("category"));
  const searchQuery = searchParams.get("q") ?? "";

  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const updateUrlParams = (category: CategoryFilter, query: string) => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (query) params.set("q", query);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
  };

  const handleCategoryChange = (category: CategoryFilter) => {
    updateUrlParams(category, searchQuery);
    trackEvent("category_select", { category, source: "categories_tabs" });
  };

  const handleSearchChange = (query: string) => {
    updateUrlParams(activeCategory, query);
  };

  const handleClearFilters = () => {
    setSelectedSize("all");
    setSortBy("featured");
    router.replace(pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== "all" && product.category !== activeCategory) {
        return false;
      }

      if (selectedSize !== "all") {
        const hasSize = product.variants.some(
          (v) => v.size === selectedSize && v.available
        );
        if (!hasSize) return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.description,
          product.sku,
          product.category,
          ...product.variants.map((v) => v.color),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "newest":
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "featured":
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
    }

    return sorted;
  }, [activeCategory, searchQuery, selectedSize, sortBy]);

  const hasActiveFilters =
    activeCategory !== "all" ||
    searchQuery.trim().length > 0 ||
    selectedSize !== "all" ||
    sortBy !== "featured";

  return (
    <div className="editorial-container py-12 md:py-16 lg:py-20">
      <ProductFilters
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedSize={selectedSize}
        onSizeChange={setSelectedSize}
        availableSizes={ALL_SIZES}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filteredProducts.length}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      <ProductGrid
        products={filteredProducts}
        emptyMessage="Try adjusting your search, size, or collection tab to explore more styles."
        onClearFilters={handleClearFilters}
        priorityCount={4}
      />
    </div>
  );
}
