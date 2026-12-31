import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "whatsapp" | "ghost" | "light";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "gala-button bg-[var(--primary)] text-[#FAF7F2] border border-[var(--primary)] hover:bg-[var(--accent)] hover:border-[var(--accent)]",
  secondary:
    "gala-button bg-[var(--accent)] text-[#FAF7F2] border border-[var(--accent)] hover:bg-[var(--primary)] hover:border-[var(--primary)]",
  outline:
    "bg-transparent text-[var(--foreground)] border border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[#FAF7F2]",
  light:
    "bg-[#FAF7F2] text-[#171512] border border-[#FAF7F2] hover:bg-transparent hover:text-[#FAF7F2]",
  whatsapp:
    "bg-[var(--whatsapp)] text-white border border-[var(--whatsapp)] hover:bg-[#126D3C] hover:border-[#126D3C]",
  ghost:
    "bg-transparent text-[var(--foreground)] border border-transparent hover:text-[var(--accent)]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-5 text-[11px] tracking-[0.2em]",
  md: "min-h-[46px] px-7 text-[12px] tracking-[0.2em]",
  lg: "min-h-[52px] px-9 text-[12px] tracking-[0.22em]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2.5 uppercase font-normal whitespace-nowrap transition-colors duration-300 ease-out cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends CommonProps {
  href: string;
  external?: boolean;
  onClick?: AnchorHTMLAttributes<HTMLAnchorElement>["onClick"];
  ariaLabel?: string;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external = false,
  onClick,
  ariaLabel,
}: LinkButtonProps) {
  const classes = cn(baseClasses, variantStyles[variant], sizeStyles[size], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={ariaLabel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </Link>
  );
}
