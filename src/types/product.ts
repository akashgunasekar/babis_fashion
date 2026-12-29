export type Category = "western" | "traditional";

export interface ProductVariant {
  size: string;
  color: string;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  variants: ProductVariant[];
  available: boolean;
  isNew: boolean;
  isFeatured: boolean;
}

export interface CategoryInfo {
  id: Category | "all";
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  shortDescription: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  href: string;
}
