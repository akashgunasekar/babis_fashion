import { FaWhatsapp } from "react-icons/fa6";
import { HeartHandshake, Sparkles, UserCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const BENEFITS = [
  {
    icon: Sparkles,
    title: "Carefully Curated Styles",
    description: "Thoughtfully chosen silhouettes across modern Western and traditional edits.",
  },
  {
    icon: UserCheck,
    title: "Personal Shopping Assistance",
    description: "Direct guidance for styling ideas, sizing queries, and piece availability.",
  },
  {
    icon: FaWhatsapp,
    title: "Easy WhatsApp Ordering",
    description: "Select your favourites and place enquiries directly in a single message.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Support",
    description: "Dedicated assistance from first enquiry through order confirmation.",
  },
];

export function BrandBenefits() {
  return (
    <section className="bg-[var(--surface)] border-y border-[var(--border)] py-14 md:py-20">
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={idx * 0.06}>
                <div className="flex flex-col items-start lg:items-center lg:text-center">
                  <Icon
                    size={24}
                    strokeWidth={1.15}
                    className="text-[var(--accent)] mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-editorial text-[20px] md:text-[21px] text-[var(--foreground)] leading-[1.25]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--muted)] font-light max-w-[260px]">
                    {benefit.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
