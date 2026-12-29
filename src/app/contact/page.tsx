import { FaWhatsapp } from "react-icons/fa6";
import type { Metadata } from "next";
import { Clock, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/config/site";
import { buildGeneralWhatsAppUrl, isWhatsAppConfigured } from "@/lib/whatsapp";
import { ContactForm } from "@/components/contact/ContactForm";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Babi’s Fashion on WhatsApp or Instagram for product enquiries, size assistance, and order guidance.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Babi’s Fashion",
    description:
      "Need help choosing a style, checking availability, or placing an order? We’re here to help.",
    images: ["/images/editorial/categories-banner.webp"],
  },
};

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "place-order",
    question: "How do I place an order?",
    answer:
      "Browse our Western Wear or Traditional Wear collections, open any piece in Quick View, choose your available size and colour, adjust the quantity, and tap “Order on WhatsApp”. This opens a pre-filled message so our team can personally confirm your order.",
  },
  {
    id: "availability",
    question: "How do I check product availability?",
    answer:
      "Each product quick-view displays size and colour options. When you send an enquiry via WhatsApp, we will confirm live stock availability for your selected size and colour before you proceed.",
  },
  {
    id: "size-help",
    question: "How do I choose the correct size?",
    answer:
      "If you are unsure between sizes or would like garment measurements, select “Size Assistance” in our contact form or mention your enquiry in WhatsApp and we will guide you personally.",
  },
  {
    id: "payment-delivery",
    question: "How are payment and delivery confirmed?",
    answer:
      "Because orders are handled directly via WhatsApp, payment options, delivery timelines, and any applicable charges are shared and confirmed personally with you after verifying availability.",
  },
];

export default function ContactPage() {
  const configured = isWhatsAppConfigured();
  const whatsappUrl = buildGeneralWhatsAppUrl();

  return (
    <>
      <section className="bg-[var(--background)] pt-14 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
        <div className="editorial-container">
          {/* Header */}
          <div className="max-w-2xl mb-14 md:mb-18">
            <p className="eyebrow text-[var(--accent)] mb-3.5">Personal Assistance</p>
            <h1 className="heading-page text-[var(--foreground)]">
              Let’s Talk <span className="italic">Fashion.</span>
            </h1>
            <p className="mt-5 text-[15px] md:text-[17px] leading-[1.75] text-[var(--muted)] font-light">
              Need help choosing a style, checking availability or placing an order? We’re here to
              help.
            </p>
          </div>

          {/* Two-column Contact layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="border-t border-[var(--border)] pt-7">
                <div className="flex items-start gap-4">
                  <FaWhatsapp
                    size={20}
                    className="mt-1 shrink-0 text-[var(--whatsapp)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="eyebrow text-[var(--muted)]">WhatsApp</h2>
                    {configured && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block font-editorial text-[24px] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                      >
                        {siteConfig.whatsappDisplay || "Chat on WhatsApp"}
                      </a>
                    ) : (
                      <p className="mt-2 text-[15px] text-[var(--foreground)] font-light">
                        WhatsApp is currently unavailable.
                      </p>
                    )}
                    <p className="mt-1.5 text-[14px] text-[var(--muted)] font-light">
                      {configured && "Enquire about sizing, availability and orders."}
                    </p>
                  </div>
                </div>
              </div>

              {siteConfig.instagramUrl && (
              <div className="border-t border-[var(--border)] pt-7">
                <div className="flex items-start gap-4">
                  <InstagramIcon
                    size={20}
                    strokeWidth={1.35}
                    className="mt-1 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="eyebrow text-[var(--muted)]">Instagram</h2>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block font-editorial text-[24px] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                    >
                      {siteConfig.instagramHandle}
                    </a>
                    <p className="mt-1.5 text-[14px] text-[var(--muted)] font-light">
                      Follow along for styling notes, new edits, and seasonal inspiration.
                    </p>
                  </div>
                </div>
              </div>
              )}

              {siteConfig.email && (
              <div className="border-t border-[var(--border)] pt-7">
                <div className="flex items-start gap-4">
                  <Mail
                    size={20}
                    strokeWidth={1.35}
                    className="mt-1 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="eyebrow text-[var(--muted)]">Email</h2>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-2 block font-editorial text-[24px] text-[var(--foreground)] hover:text-[var(--accent)] transition-colors break-all"
                    >
                      {siteConfig.email}
                    </a>
                    <p className="mt-1.5 text-[14px] text-[var(--muted)] font-light">
                      For general enquiries and brand correspondence.
                    </p>
                  </div>
                </div>
              </div>
              )}

              {siteConfig.businessHours && (
                <div className="border-t border-[var(--border)] pt-7">
                  <div className="flex items-start gap-4">
                    <Clock
                      size={20}
                      strokeWidth={1.35}
                      className="mt-1 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="eyebrow text-[var(--muted)]">Hours</h2>
                      <p className="mt-2 text-[15px] text-[var(--foreground)] font-light">
                        {siteConfig.businessHours}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-space bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="editorial-container">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Questions"
              heading={
                <>
                  Frequently <span className="italic">Asked.</span>
                </>
              }
            />
            <div className="mt-12 md:mt-14">
              <Accordion items={FAQ_ITEMS} defaultOpenId="place-order" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
