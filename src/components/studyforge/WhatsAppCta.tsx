import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { whatsappLink, whatsappMessageLink } from "@/data/studyforge";

type Props = {
  children: ReactNode;
  /** Full prefilled WhatsApp message; takes priority over `details`. */
  message?: string;
  details?: { semester?: string; subject?: string; topic?: string };
  variant?: "primary" | "whatsapp" | "outline" | "ink";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

const variants = {
  primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/95 active:scale-[0.98]",
  whatsapp:
    "bg-whatsapp text-whatsapp-foreground shadow-sm hover:brightness-105 active:scale-[0.98]",
  outline:
    "border border-border bg-card text-foreground shadow-sm hover:border-primary/40 hover:bg-accent",
  ink: "bg-ink text-ink-foreground hover:bg-ink/90 active:scale-[0.98]",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-xs font-semibold rounded-lg",
  md: "h-11 px-5 text-sm font-semibold rounded-xl",
  lg: "h-12 px-6 text-sm font-semibold rounded-xl sm:text-base",
} as const;

export function WhatsAppCta({
  children,
  message,
  details,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  return (
    <a
      href={message ? whatsappMessageLink(message) : whatsappLink(details)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all duration-200",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </a>
  );
}
