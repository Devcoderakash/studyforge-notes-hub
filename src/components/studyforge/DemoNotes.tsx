import { useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { RGPV_DEMO_NOTES, demoRequestMessage, type DemoNote } from "@/data/studyforge";
import { NotePreview } from "./NotePreview";
import { StatusBadge } from "./StatusBadge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-border bg-secondary px-2.5 py-1 text-[0.65rem] font-bold tracking-wide text-muted-foreground uppercase">
      {children}
    </span>
  );
}

export function DemoNotes() {
  const [openNote, setOpenNote] = useState<DemoNote | null>(null);

  return (
    <section id="demo-notes" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            RGPV Notes — See the Quality First 👀
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Want to see the quality first? Get a free Unit 1 demo directly on WhatsApp — no signup,
            no forms.
          </p>
        </Reveal>

        {/* Mobile: horizontal swipe cards. Desktop: grid. */}
        <div className="no-scrollbar mt-10 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {RGPV_DEMO_NOTES.map((note, i) => (
            <Reveal
              key={note.id}
              delay={i * 50}
              className="min-w-[82%] snap-center sm:min-w-0"
            >
              <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                <div className="h-56 overflow-hidden rounded-2xl bg-secondary/60 p-2">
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
                <div className="flex flex-1 flex-col px-2 pt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.7rem] font-bold tracking-widest text-primary uppercase">
                        {note.subject}
                      </p>
                      <h3 className="mt-1 text-base font-bold">{note.topic}</h3>
                    </div>
                    <StatusBadge status={note.status} />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Tag>RGPV</Tag>
                    {note.units ? <Tag>{note.units} Units</Tag> : null}
                    <Tag>Handwritten</Tag>
                    <Tag>Exam Ready</Tag>
                  </div>

                  <p className="mt-3 text-[0.7rem] font-bold tracking-wide text-whatsapp uppercase">
                    Free Unit 1 Demo
                  </p>

                  <div className="mt-4 space-y-2">
                    <WhatsAppCta
                      variant="whatsapp"
                      className="w-full"
                      message={demoRequestMessage(note.subject)}
                      ariaLabel={`Get free Unit 1 demo for ${note.subject} on WhatsApp`}
                    >
                      📲 Get Free Demo on WhatsApp
                    </WhatsAppCta>
                    <button
                      type="button"
                      onClick={() => setOpenNote(note)}
                      className="inline-flex h-11 w-full items-center justify-center rounded-2xl border border-border bg-secondary text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent"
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
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${note.subject} — ${note.topic} preview`}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm duration-200 animate-in fade-in sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-border bg-background p-4 shadow-card duration-300 animate-in slide-in-from-bottom-6 sm:rounded-3xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Notes
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-h-[320px] rounded-3xl bg-secondary/60 p-3 sm:min-h-[420px]">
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
            <p className="mt-4 text-[0.7rem] font-bold tracking-widest text-primary uppercase">
              {note.subject}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold tracking-tight">{note.topic}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Tag>RGPV</Tag>
              {note.units ? <Tag>{note.units} Units</Tag> : null}
              <Tag>Handwritten</Tag>
              <Tag>Exam Ready</Tag>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note.description}</p>

            <ul className="mt-5 space-y-2">
              {note.points.map((point) => (
                <li key={point} className="flex gap-2 text-sm text-foreground/80">
                  <span className="text-whatsapp" aria-hidden>
                    ✓
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-auto space-y-3 pt-6">
              <WhatsAppCta
                size="lg"
                variant="whatsapp"
                className="w-full"
                message={demoRequestMessage(note.subject)}
                ariaLabel={`Get free Unit 1 demo for ${note.subject} on WhatsApp`}
              >
                📲 Get Free Unit 1 Demo on WhatsApp
              </WhatsAppCta>
              <p className="text-xs text-muted-foreground">
                We send the Unit 1 demo personally on WhatsApp. Complete notes start from ₹49 per
                unit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
