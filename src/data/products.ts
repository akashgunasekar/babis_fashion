import type { Product } from "@/types/product";

/**
 * DEMO CATALOGUE DATA — PHASE 1 DEVELOPMENT PLACEHOLDERS
 * -----------------------------------------------------
 * Replace product titles, SKUs, prices, variants, availability, and image paths
 * with confirmed Babi's Fashion inventory before production launch.
 */
export const PRODUCTS: Product[] = [
  {
    "id": "bf-w005",
    "slug": "cherry-midi",
    "sku": "BF-W005",
    "name": "Cherry Pleated Midi Dress",
    "category": "western",
    "description": "An asymmetric neckline and fine pleats give this cherry red midi a fluid silhouette. Pair with a slim heel for evening.",
    "price": 3650,
    "images": [
      "/images/products/cherry-midi.webp"
    ],
    "variants": [
      {
        "size": "S",
        "color": "Cherry Red",
        "available": true
      },
      {
        "size": "M",
        "color": "Cherry Red",
        "available": true
      },
      {
        "size": "L",
        "color": "Cherry Red",
        "available": true
      },
      {
        "size": "XL",
        "color": "Cherry Red",
        "available": true
      }
    ],
    "available": true,
    "isNew": true,
    "isFeatured": true
  },
  {
    "id": "bf-t005",
    "slug": "rose-anarkali",
    "sku": "BF-T005",
    "name": "Rose Embroidered Anarkali",
    "category": "traditional",
    "description": "A full skirt, delicate embroidery and a sheer dupatta with gold edging bring soft movement to this festive set.",
    "price": 5850,
    "images": [
      "/images/products/rose-anarkali.webp"
    ],
    "variants": [
      {
        "size": "S",
        "color": "Rose Pink",
        "available": true
      },
      {
        "size": "M",
        "color": "Rose Pink",
        "available": true
      },
      {
        "size": "L",
        "color": "Rose Pink",
        "available": true
      },
      {
        "size": "XL",
        "color": "Rose Pink",
        "available": true
      }
    ],
    "available": true,
    "isNew": true,
    "isFeatured": true
  },
  {
    "id": "bf-w006",
    "slug": "sky-jumpsuit",
    "sku": "BF-W006",
    "name": "Sky Blue Wide-Leg Jumpsuit",
    "category": "western",
    "description": "A fitted waistband defines the waist above relaxed wide legs. The pale blue finish keeps the look light.",
    "price": 4250,
    "images": [
      "/images/products/sky-jumpsuit.webp"
    ],
    "variants": [
      {
        "size": "S",
        "color": "Sky Blue",
        "available": true
      },
      {
        "size": "M",
        "color": "Sky Blue",
        "available": true
      },
      {
        "size": "L",
        "color": "Sky Blue",
        "available": true
      },
      {
        "size": "XL",
        "color": "Sky Blue",
        "available": true
      }
    ],
    "available": true,
    "isNew": true,
    "isFeatured": true
  },
  {
    "id": "bf-t006",
    "slug": "indigo-saree",
    "sku": "BF-T006",
    "name": "Midnight Indigo Saree",
    "category": "traditional",
    "description": "A broad silver border frames the deep indigo drape. Finish the look with silver earrings and a tonal blouse.",
    "price": 6950,
    "images": [
      "/images/products/indigo-saree.webp"
    ],
    "variants": [
      {
        "size": "Free Size",
        "color": "Indigo",
        "available": true
      }
    ],
    "available": true,
    "isNew": true,
    "isFeatured": true
  },
  {
    id: "bf-w-001",
    slug: "espresso-ivory-draped-satin-dress",
    sku: "BF-W001",
    name: "Espresso & Ivory Draped Satin Dress",
    category: "western",
    description:
      "An asymmetrical midi silhouette sculpted in lustrous double-faced satin. Finished with diagonal ivory contrast draping, a soft structured shoulder, and a fluid bias-cut hem designed for evening poise.",
    price: 4850,
    originalPrice: 5400,
    images: [
      "/images/products/western-satin-dress.webp",
      "/images/products/western-satin-dress-detail.webp",
    ],
    variants: [
      { size: "XS", color: "Espresso", available: true },
      { size: "S", color: "Espresso", available: true },
      { size: "M", color: "Espresso", available: true },
      { size: "L", color: "Espresso", available: true },
      { size: "XL", color: "Espresso", available: false },
      { size: "S", color: "Black", available: true },
      { size: "M", color: "Black", available: true },
      { size: "L", color: "Black", available: false },
    ],
    available: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "bf-t-001",
    slug: "champagne-tissue-silk-saree",
    sku: "BF-T001",
    name: "Champagne & Burgundy Tissue Silk Saree",
    category: "traditional",
    description:
      "A luminous tissue silk saree woven with muted champagne-gold threads and framed by a refined deep burgundy zari border. Draped effortlessly for intimate celebrations, receptions, and timeless gatherings.",
    price: 7950,
    images: [
      "/images/products/traditional-tissue-saree.webp",
      "/images/products/traditional-tissue-saree-detail.webp",
    ],
    variants: [
      { size: "Free Size", color: "Champagne Gold", available: true },
      { size: "Free Size", color: "Burgundy", available: true },
      { size: "Free Size", color: "Rosewood", available: false },
    ],
    available: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "bf-w-002",
    slug: "ivory-tailored-silk-blazer-coord",
    sku: "BF-W002",
    name: "Ivory Tailored Silk Blazer Co-ord",
    category: "western",
    description:
      "A relaxed two-piece tailored set comprising a single-breasted ivory silk-blend blazer and fluid wide-leg trousers. Softly structured shoulders bring understated clarity from daylight meetings to gallery evenings.",
    price: 6400,
    images: [
      "/images/products/western-ivory-blazer.webp",
      "/images/products/western-ivory-blazer-alt.webp",
    ],
    variants: [
      { size: "XS", color: "Warm Ivory", available: true },
      { size: "S", color: "Warm Ivory", available: true },
      { size: "M", color: "Warm Ivory", available: true },
      { size: "L", color: "Warm Ivory", available: true },
      { size: "XL", color: "Warm Ivory", available: true },
      { size: "S", color: "Sand", available: true },
      { size: "M", color: "Sand", available: false },
    ],
    available: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "bf-t-002",
    slug: "deep-burgundy-handwoven-silk-saree",
    sku: "BF-T002",
    name: "Deep Burgundy Handwoven Silk Saree",
    category: "traditional",
    description:
      "Rich deep burgundy silk balanced by an understated antique gold woven border. Light in drape with a graceful matte-lustre finish that feels serene, modern, and enduringly classic.",
    price: 6850,
    originalPrice: 7600,
    images: [
      "/images/products/traditional-burgundy-saree.webp",
      "/images/products/traditional-burgundy-saree-alt.webp",
    ],
    variants: [
      { size: "Free Size", color: "Deep Burgundy", available: true },
      { size: "Free Size", color: "Wine", available: true },
      { size: "Free Size", color: "Ivory", available: true },
    ],
    available: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "bf-w-003",
    slug: "sculpted-ivory-linen-atelier-blazer",
    sku: "BF-W003",
    name: "Sculpted Ivory Linen Blazer",
    category: "western",
    description:
      "Tailored from breathable natural linen in warm ivory, cut with clean notched lapels, tonal horn button fastening, and refined flap pockets. An effortless layering piece for every season.",
    price: 3950,
    images: ["/images/products/western-linen-blazer.webp"],
    variants: [
      { size: "XS", color: "Cream", available: true },
      { size: "S", color: "Cream", available: true },
      { size: "M", color: "Cream", available: true },
      { size: "L", color: "Cream", available: false },
      { size: "S", color: "Stone", available: true },
      { size: "M", color: "Stone", available: true },
    ],
    available: true,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "bf-t-003",
    slug: "wine-zari-border-silk-dupatta-drape",
    sku: "BF-T003",
    name: "Wine Zari Border Silk Drape",
    category: "traditional",
    description:
      "A versatile silk drape in deep wine finished with a wide, intricately woven muted gold pallu border. Designed to elevate ivory kurtas, contemporary separates, or classic festive ensembles.",
    price: 3250,
    images: ["/images/products/traditional-zari-drape.webp"],
    variants: [
      { size: "Free Size", color: "Wine", available: true },
      { size: "Free Size", color: "Burgundy", available: true },
      { size: "Free Size", color: "Champagne", available: true },
    ],
    available: true,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "bf-w-004",
    slug: "champagne-bias-cut-silk-slip-dress",
    sku: "BF-W004",
    name: "Champagne Bias-Cut Slip Dress",
    category: "western",
    description:
      "Cut on the bias from softly lustrous champagne silk-satin to skim the silhouette effortlessly. Styled with slender straps and a gentle neckline that pairs seamlessly beneath tailored blazers.",
    price: 3600,
    images: ["/images/products/western-champagne-slip.webp"],
    variants: [
      { size: "XS", color: "Champagne", available: true },
      { size: "S", color: "Champagne", available: true },
      { size: "M", color: "Champagne", available: true },
      { size: "L", color: "Champagne", available: true },
      { size: "S", color: "Black", available: true },
      { size: "M", color: "Black", available: true },
    ],
    available: true,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "bf-t-004",
    slug: "burgundy-minimalist-blouse-saree-edit",
    sku: "BF-T004",
    name: "Burgundy Minimalist Saree Ensemble",
    category: "traditional",
    description:
      "A paired festive edit uniting a tailored boat-neck silk blouse with our signature muted gold-bordered burgundy weave. Refined, breathable, and styled for effortless elegance.",
    price: 7200,
    images: [
      "/images/products/traditional-heritage-edit.webp",
      "/images/products/traditional-burgundy-saree.webp",
    ],
    variants: [
      { size: "XS", color: "Deep Burgundy", available: true },
      { size: "S", color: "Deep Burgundy", available: true },
      { size: "M", color: "Deep Burgundy", available: true },
      { size: "L", color: "Deep Burgundy", available: true },
      { size: "XL", color: "Deep Burgundy", available: false },
    ],
    available: true,
    isNew: false,
    isFeatured: true,
  },
];

export const ALL_SIZES = Array.from(
  new Set(PRODUCTS.flatMap((p) => p.variants.map((v) => v.size)))
);

export const INSTAGRAM_GALLERY = [
  {
    id: "ig-1",
    image: "/images/collections/western-collection.webp",
    alt: "Draped espresso and ivory satin evening dress editorial",
    caption: "Contemporary lines",
  },
  {
    id: "ig-2",
    image: "/images/collections/traditional-collection.webp",
    alt: "Champagne tissue silk saree with burgundy border",
    caption: "Quiet heritage",
  },
  {
    id: "ig-3",
    image: "/images/products/western-ivory-blazer.webp",
    alt: "Tailored warm ivory silk blazer co-ord",
    caption: "Modern tailoring",
  },
  {
    id: "ig-4",
    image: "/images/products/traditional-zari-drape.webp",
    alt: "Folded deep burgundy zari silk drape on brass rail",
    caption: "Woven detail",
  },
  {
    id: "ig-5",
    image: "/images/products/traditional-burgundy-saree.webp",
    alt: "Deep burgundy handwoven silk saree editorial portrait",
    caption: "Timeless poise",
  },
];
