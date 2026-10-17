import { cn } from "@/lib/utils";

const accentMap = {
  violet: "text-primary",
  lavender: "text-accent-foreground",
  ink: "text-ink",
} as const;

/**
 * Original handwritten-style note mockup used as a placeholder preview.
 * Pass `image` on a demo note to swap in a real scan later.
 */
export function NotePreview({
  subject,
  topic,
  points,
  formula,
  accent = "violet",
  image,
  size = "md",
  className,
}: {
  subject: string;
  topic: string;
  points: string[];
  formula?: string | undefined;
  accent?: "violet" | "lavender" | "ink" | undefined;
  image?: string | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  className?: string | undefined;
}) {
  if (image) {
    return (
      <img
        src={image}
        alt={`${subject} — ${topic} notes preview`}
        loading="lazy"
        className={cn(
          "h-full w-full rounded-2xl bg-card",
          size === "lg" ? "object-contain" : "object-cover object-top",
          className,
        )}
      />
    );
  }
  const scale = size === "sm" ? "text-[0.65rem]" : size === "lg" ? "text-sm" : "text-xs";

  return (
    <div
      className={cn(
        "ruled-paper relative h-full w-full overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-5",
        scale,
        className,
      )}
      aria-label={`${subject} ${topic} note preview`}
    >
      <div className="absolute inset-y-0 left-6 w-px bg-red-400/25" aria-hidden />
      <div className="relative pl-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-primary-soft px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-accent-foreground uppercase">
            {subject}
          </span>
          <span className="font-hand text-base text-muted-foreground">Unit — 1</span>
        </div>

        <h4 className={cn("font-hand mt-2.5 text-2xl leading-tight font-bold", accentMap[accent])}>
          {topic}
        </h4>
        <div className="mt-1 h-1 w-20 rounded-full bg-primary/20" aria-hidden />

        <ul className="mt-3 space-y-1.5">
          {points.map((point) => (
            <li key={point} className="flex gap-2 leading-snug text-foreground/85">
              <span className="text-whatsapp font-bold" aria-hidden>
                ✓
              </span>
              <span className="font-hand text-lg leading-snug">{point}</span>
            </li>
          ))}
        </ul>

        {formula ? (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dashed border-primary/30 bg-primary-soft/40 px-2.5 py-1">
            <span className="font-hand text-base font-semibold text-primary">{formula}</span>
          </div>
        ) : null}

        <div className="mt-3 flex items-center gap-2">
          <span className="font-hand text-base text-primary" aria-hidden>
            ⟶
          </span>
          <span className="rounded bg-ink px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wide text-ink-foreground uppercase">
            Important
          </span>
          <span className="font-hand text-base text-muted-foreground">exam mein aata hai</span>
        </div>

        <svg
          className="mt-3 h-8 w-full text-primary/30"
          viewBox="0 0 200 40"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 34 C 40 6, 70 30, 104 12 S 170 26, 196 6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="104" cy="12" r="2.5" fill="currentColor" />
          <circle cx="4" cy="34" r="2.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
