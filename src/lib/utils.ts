import type { Category } from "@/types/product";

export function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCategoryLabel(category: Category): string {
  return category === "western" ? "Western Wear" : "Traditional Wear";
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

const COLOR_SWATCH_MAP: Record<string, string> = {
  "Cherry Red": "#ac122e",
  "Rose Pink": "#dc9ca7",
  "Sky Blue": "#96c6df",
  Indigo: "#242751",
  Ivory: "#F3EFE6",
  "Warm Ivory": "#F3EFE6",
  Cream: "#EFE9DC",
  Champagne: "#D6C3A5",
  "Champagne Gold": "#C2A88B",
  Gold: "#C2A88B",
  Burgundy: "#782D40",
  "Deep Burgundy": "#632233",
  Wine: "#5E1F31",
  Charcoal: "#2A2724",
  Espresso: "#3A2D28",
  Black: "#171512",
  Sand: "#D8C8B4",
  Taupe: "#9A8A7B",
  Sage: "#8E9689",
  Blush: "#D9B7B2",
  "Rosewood": "#8F4A54",
  Bronze: "#8A6F52",
  Pearl: "#ECE7DF",
  Stone: "#B8AEA2",
  Olive: "#5E624D",
  Emerald: "#1E4D3E",
};

export function getColorSwatch(colorName: string): string {
  return COLOR_SWATCH_MAP[colorName] ?? "#C2A88B";
}
