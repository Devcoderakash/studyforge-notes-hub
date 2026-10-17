import { useEffect, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { RGPV_DEMO_NOTES, demoRequestMessage, type DemoNote } from "@/data/studyforge";
import { NotePreview } from "./NotePreview";
import { StatusBadge } from "./StatusBadge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-md border border-border bg-secondary/80 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-muted-foreground uppercase">
      {children}
    </span>
  );
}

export function DemoNotes() {
  const [openNote, setOpenNote] = useState<DemoNote | null>(null);

  return (
    <section id="demo-notes" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            Sample Study Notes
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            RGPV Notes — Review Quality Before Deciding
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            Review handwritten excerpts below or receive the full Unit 1 PDF demo on WhatsApp — no
            account or signup needed.
          </p>
        </Reveal>

        {/* Mobile: horizontal swipe cards. Desktop: grid. */}
        <div className="no-scrollbar mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {RGPV_DEMO_NOTES.map((note, i) => (
            <Reveal key={note.id} delay={i * 50} className="min-w-[84%] snap-center sm:min-w-0">
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                <div className="h-56 overflow-hidden rounded-xl bg-secondary/40 p-2">
                  <NotePreview
                    subject={note.subject}
                    topic={note.topic}
                    points={note.points.slice(0, 2)}
                    formula={note.formula}
                    accent={note.accent}
                    image={note.image}
                    size="sm"
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                        {note.subject}
                      </span>
                      <h3 className="mt-1 text-sm font-bold text-foreground sm:text-base">
                        {note.topic}
                      </h3>
                    </div>
                    <StatusBadge status={note.status} />
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <Tag>RGPV</Tag>
                    {note.units ? <Tag>{note.units} Units</Tag> : null}
                    <Tag>Handwritten</Tag>
                    <Tag>Exam Ready</Tag>
                  </div>

                  <div className="mt-auto space-y-2 pt-4">
                    <WhatsAppCta
                      variant="whatsapp"
                      size="sm"
                      className="w-full"
                      message={demoRequestMessage(note.subject)}
                      ariaLabel={`Get free Unit 1 demo for ${note.subject} on WhatsApp`}
                    >
                      📲 Get Free Demo on WhatsApp
                    </WhatsAppCta>
                    <button
                      type="button"
                      onClick={() => setOpenNote(note)}
                      className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-border bg-secondary/60 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                    >
                      Preview Quality
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {openNote ? <DemoModal note={openNote} onClose={() => setOpenNote(null)} /> : null}
    </section>
  );
}

function DemoModal({ note, onClose }: { note: DemoNote; onClose: () => void }) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${note.subject} — ${note.topic} preview`}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs duration-200 animate-in fade-in sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-border bg-card p-4 shadow-xl duration-300 animate-in slide-in-from-bottom-4 sm:rounded-2xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Notes
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-h-[300px] rounded-xl bg-secondary/50 p-2 sm:min-h-[400px]">
            <NotePreview
              subject={note.subject}
              topic={note.topic}
              points={note.points}
              formula={note.formula}
              accent={note.accent}
              image={note.image}
              size="lg"
            />
          </div>
          <div className="flex flex-col">
            <StatusBadge status={note.status} className="self-start" />
            <span className="mt-3 font-mono text-xs font-bold tracking-wider text-primary uppercase">
              {note.subject}
            </span>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {note.topic}
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <Tag>RGPV</Tag>
              {note.units ? <Tag>{note.units} Units</Tag> : null}
              <Tag>Handwritten</Tag>
              <Tag>Exam Ready</Tag>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note.description}</p>

            <div className="mt-4 rounded-xl border border-border/80 bg-background/50 p-3.5">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                Included in this unit:
              </p>
              <ul className="mt-2 space-y-1.5">
                {note.points.map((point) => (
                  <li key={point} className="flex gap-2 text-xs text-foreground/85 sm:text-sm">
                    <span className="font-bold text-whatsapp" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto space-y-2 pt-5">
              <WhatsAppCta
                size="md"
                variant="whatsapp"
                className="w-full"
                message={demoRequestMessage(note.subject)}
                ariaLabel={`Get free Unit 1 demo for ${note.subject} on WhatsApp`}
              >
                📲 Get Free Unit 1 Demo on WhatsApp
              </WhatsAppCta>
              <p className="text-center text-xs text-muted-foreground">
                Delivered personally on WhatsApp. Full subject units start from ₹29.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
