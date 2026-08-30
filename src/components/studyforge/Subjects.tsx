import { useState } from "react";
import { COMING_SOON_YEARS, CUSTOM_NOTES, SEMESTERS, demoRequestMessage } from "@/data/studyforge";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function Subjects() {
  const [active, setActive] = useState(SEMESTERS[1]!.id);
  const semester = SEMESTERS.find((s) => s.id === active) ?? SEMESTERS[0]!;

  return (
    <section id="subjects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-[0.7rem] font-bold tracking-wide text-accent-foreground uppercase">
            SISTec / RGPV — CSE
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Starting with your semester.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Focused first on the subjects our juniors actually study.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 inline-flex rounded-2xl border border-border bg-card p-1 shadow-soft">
            {SEMESTERS.map((sem) => (
              <button
                key={sem.id}
                type="button"
                onClick={() => setActive(sem.id)}
                aria-pressed={active === sem.id}
                className={cn(
                  "rounded-xl px-6 py-2.5 text-sm font-semibold transition-all duration-200",
                  active === sem.id
                    ? "bg-gradient-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {sem.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {semester.subjects.map((subject, i) => {
            const hasDemo = subject.status === "Demo Available" || subject.status === "Available";
            return (
              <Reveal key={`${semester.id}-${subject.code}-${subject.name}`} delay={i * 40}>
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.7rem] font-bold tracking-widest text-primary">
                        {subject.code}
                      </p>
                      <h3 className="mt-1.5 text-sm leading-snug font-semibold">{subject.name}</h3>
                    </div>
                    <StatusBadge status={subject.status} />
                  </div>
                  <div className="mt-auto pt-4">
                    {hasDemo ? (
                      <>
                        <p className="text-[0.65rem] font-bold tracking-wide text-whatsapp uppercase">
                          Free Unit 1 Demo
                        </p>
                        <WhatsAppCta
                          variant="whatsapp"
                          size="sm"
                          className="mt-2 w-full"
                          message={demoRequestMessage(subject.name)}
                          ariaLabel={`Get free Unit 1 demo for ${subject.name} on WhatsApp`}
                        >
                          📲 Get Free Demo
                        </WhatsAppCta>
                      </>
                    ) : (
                      <WhatsAppCta
                        variant="outline"
                        size="sm"
                        className="w-full"
                        message={`Hi StudyForge! 👋\nI want notes for ${subject.name} (${subject.code}).\nRequirement:`}
                        ariaLabel={`Request ${subject.name} notes on WhatsApp`}
                      >
                        📲 Request on WhatsApp
                      </WhatsAppCta>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={60}>
          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-soft">
            <p className="text-sm font-semibold">Other years</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Every 1st-year subject has 5 units with topic-by-topic notes. Later years are being
              added — but you can still request anything from them right now.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COMING_SOON_YEARS.map((year) => (
                <li key={year.label} className="flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5">
                  <span className="text-xs font-semibold">{year.label}</span>
                  <StatusBadge status="Coming Soon" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-4 flex flex-col items-start gap-3 rounded-3xl border border-dashed border-primary/30 bg-accent/40 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Notes are student-prepared for the RGPV curriculum — not official college material. Your
              subject not listed here?
            </p>
            <WhatsAppCta
              variant="ink"
              size="sm"
              className="w-full shrink-0 sm:w-auto"
              message={CUSTOM_NOTES.message}
            >
              📲 Ask about a subject
            </WhatsAppCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
