export type AnalyticsEventName =
  | "category_select"
  | "product_view"
  | "whatsapp_order_click"
  | "contact_enquiry_click"
  | "instagram_outbound_click";

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Fires privacy-respecting analytics events only when corresponding providers
 * are configured via environment variables. Note: intentionally never emits a
 * purchase event for WhatsApp clicks because payment is not confirmed online.
 */
export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}): void {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params });
  }

  if (typeof window.fbq === "function") {
    const metaEventMap: Record<AnalyticsEventName, string> = {
      category_select: "ViewContent",
      product_view: "ViewContent",
      whatsapp_order_click: "Contact",
      contact_enquiry_click: "Contact",
      instagram_outbound_click: "Lead",
    };
    window.fbq("trackCustom", name, { ...params, mapped_event: metaEventMap[name] });
  }
}
