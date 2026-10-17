import { cn } from "@/lib/utils";
import type { SubjectStatus } from "@/data/studyforge";

const styles: Record<SubjectStatus, string> = {
  "Demo Available": "bg-primary/10 text-primary border border-primary/20",
  Available: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
  "Coming Soon": "bg-muted text-muted-foreground border border-border",
  Request: "bg-secondary text-secondary-foreground border border-border",
  "Notes Available": "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
};

export function StatusBadge({ status, className }: { status: SubjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide whitespace-nowrap uppercase",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
