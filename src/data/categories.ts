import type { CategoryInfo } from "@/types/product";

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "western",
    slug: "western",
    title: "Western Wear",
    eyebrow: "CONTEMPORARY EDIT",
    description: "Modern silhouettes for every moment.",
    shortDescription:
      "Refined tailoring, fluid draped dresses, and effortless contemporary separates designed for polished everyday and evening dressing.",
    ctaLabel: "Explore Western",
    image: "/images/collections/western-collection.webp",
    imageAlt:
      "Model in contemporary draped Western evening dress in warm sunlit architectural studio",
    href: "/categories?category=western",
  },
  {
    id: "traditional",
    slug: "traditional",
    title: "Traditional Wear",
    eyebrow: "HERITAGE EDIT",
    description: "Timeless traditions, beautifully reimagined.",
    shortDescription:
      "Luminous silks, delicate zari borders, and graceful Indian silhouettes crafted to feel serene, regal, and deeply personal.",
    ctaLabel: "Explore Traditional",
    image: "/images/collections/traditional-collection.webp",
    imageAlt:
      "Model in deep burgundy and muted champagne gold silk Indian saree under sandstone archway",
    href: "/categories?category=traditional",
  },
];

export const CATEGORY_TABS = [
  { id: "all" as const, label: "All Collections" },
  { id: "western" as const, label: "Western Wear" },
  { id: "traditional" as const, label: "Traditional Wear" },
];
