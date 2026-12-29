import { siteConfig } from "@/config/site";
import { getCategoryLabel } from "@/lib/utils";
import type { Category } from "@/types/product";

export interface ProductOrderPayload {
  productUrl: string;
  productName: string;
  sku: string;
  category: Category;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
}

export interface ContactEnquiryPayload {
  fullName: string;
  phone: string;
  email?: string;
  enquiryType: string;
  message: string;
}

export function isWhatsAppConfigured(): boolean {
  return Boolean(siteConfig.whatsappNumber);
}

export function formatWhatsAppOrderMessage(payload: ProductOrderPayload): string {
  const total = payload.unitPrice * payload.quantity;
  const formattedUnitPrice = payload.unitPrice.toLocaleString("en-IN");
  const formattedTotal = total.toLocaleString("en-IN");

  return [
    "Hi Babi's Fashion!",
    "",
    "I would like to order this item:",
    payload.productUrl,
    "",
    `Product: ${payload.productName}`,
    `Product Code: ${payload.sku}`,
    `Collection: ${getCategoryLabel(payload.category)}`,
    `Size: ${payload.size}`,
    `Colour: ${payload.color}`,
    `Quantity: ${payload.quantity}`,
    `Unit Price: ₹${formattedUnitPrice}`,
    `Product Total: ₹${formattedTotal}`,
    "",
    "Please confirm availability, delivery charges and payment details.",
    "",
    "Thank you!",
  ].join("\n");
}

export function formatContactEnquiryMessage(payload: ContactEnquiryPayload): string {
  const lines = [
    "Hi Babi's Fashion!",
    "",
    "I have an enquiry:",
    "",
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
  ];

  if (payload.email?.trim()) {
    lines.push(`Email: ${payload.email.trim()}`);
  }

  lines.push(
    `Enquiry Type: ${payload.enquiryType}`,
    "",
    "Message:",
    payload.message.trim(),
    "",
    "Thank you!"
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsAppConfigured()) {
    return null;
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function buildGeneralWhatsAppUrl(
  message = "Hi Babi's Fashion! I'd love assistance exploring your collection."
): string | null {
  return buildWhatsAppUrl(message);
}
