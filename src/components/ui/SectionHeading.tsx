import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  headingClassName?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "center",
  className,
  headingClassName,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-3 md:mb-4",
            light ? "text-[#E5D5C0]" : "text-[var(--accent)]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "heading-section",
          light ? "text-[#FAF7F2]" : "text-[var(--foreground)]",
          headingClassName
        )}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 md:mt-5 text-[15px] md:text-[16px] leading-[1.7] font-light",
            light ? "text-[#FAF7F2]/80" : "text-[var(--muted)]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
