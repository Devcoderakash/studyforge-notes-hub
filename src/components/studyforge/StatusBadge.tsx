import { cn } from "@/lib/utils";
import type { SubjectStatus } from "@/data/studyforge";

const styles: Record<SubjectStatus, string> = {
  "Demo Available": "bg-primary text-primary-foreground",
  Available: "bg-whatsapp/15 text-whatsapp",
  "Coming Soon": "bg-muted text-muted-foreground",
  Request: "bg-accent text-accent-foreground",
  "Notes Available": "bg-whatsapp/15 text-whatsapp",
};

export function StatusBadge({ status, className }: { status: SubjectStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[0.7rem] font-semibold whitespace-nowrap",
        styles[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
