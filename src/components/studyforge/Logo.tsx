import { cn } from "@/lib/utils";
import { BRAND } from "@/data/studyforge";

/** StudyForge mark: an open book forming a spark/flame — "forging" knowledge. */
export function LogoMark({ className }: { className?: string | undefined }) {
  return (
    <span
      className={cn(
        "bg-gradient-primary relative inline-flex items-center justify-center overflow-hidden rounded-[0.9rem] shadow-[0_6px_18px_-8px_hsl(var(--primary)/0.7)]",
        "h-10 w-10",
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute -top-4 -right-4 h-9 w-9 rounded-full bg-white/25 blur-md" />
      <svg viewBox="0 0 32 32" className="relative h-6 w-6" fill="none">
        {/* book */}
        <path
          d="M4 8.5c3.6-1.6 7.2-1.6 10.8 0v17c-3.6-1.6-7.2-1.6-10.8 0v-17Z"
          fill="currentColor"
          className="text-primary-foreground/85"
        />
        <path
          d="M17.2 8.5c3.6-1.6 7.2-1.6 10.8 0v17c-3.6-1.6-7.2-1.6-10.8 0v-17Z"
          fill="currentColor"
          className="text-primary-foreground/55"
        />
        {/* spark */}
        <path
          d="M16 2.5l1.9 4.2 4.2 1.9-4.2 1.9L16 14.7l-1.9-4.2L9.9 8.6l4.2-1.9L16 2.5Z"
          fill="currentColor"
          className="text-primary-foreground"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string | undefined;
  markClassName?: string | undefined;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className={markClassName} />
      <span className="leading-none">
        <span className="block text-[1.05rem] font-extrabold tracking-tight">
          Study<span className="text-primary">Forge</span>
        </span>
        <span className="mt-1 block text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          by {BRAND.parent}
        </span>
      </span>
    </span>
  );
}
