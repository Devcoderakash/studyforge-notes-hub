import { useState } from "react";
import { CUSTOM_NOTES, SEMESTERS, YEAR_AVAILABILITY, demoRequestMessage } from "@/data/studyforge";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./StatusBadge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function Subjects() {
  const [active, setActive] = useState(SEMESTERS[0]!.id);
  const semester = SEMESTERS.find((s) => s.id === active) ?? SEMESTERS[0]!;

  return (
    <section id="subjects" className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-md bg-primary-soft px-2.5 py-1 text-xs font-semibold text-accent-foreground">
            SISTec / RGPV — CSE Focus
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            1st Year Subjects — All in One Place
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            Structured syllabus coverage for the core foundation subjects studied by college
            juniors.
          </p>
        </Reveal>

        {SEMESTERS.length > 1 ? (
          <Reveal delay={80}>
            <div className="mt-6 inline-flex rounded-xl border border-border bg-card p-1 shadow-xs">
              {SEMESTERS.map((sem) => (
                <button
                  key={sem.id}
                  type="button"
                  onClick={() => setActive(sem.id)}
                  aria-pressed={active === sem.id}
                  className={cn(
                    "rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200",
                    active === sem.id
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {sem.label}
                </button>
              ))}
            </div>
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {semester.subjects.map((subject, i) => {
            const hasDemo = subject.status === "Demo Available" || subject.status === "Available";
            return (
              <Reveal key={`${semester.id}-${subject.code}-${subject.name}`} delay={i * 40}>
                <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded bg-primary/10 px-2 py-0.5 font-mono text-xs font-bold text-primary">
                        {subject.code}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold text-foreground">{subject.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {subject.unit}
                      </p>
                    </div>
                    <StatusBadge status={subject.status} />
                  </div>
                  <div className="mt-auto pt-5">
                    {hasDemo ? (
                      <div>
                        <div className="mb-2 flex items-center justify-between text-xs">
                          <span className="font-semibold text-whatsapp">✓ Free Unit 1 Demo</span>
                          <span className="text-muted-foreground">PDF preview</span>
                        </div>
                        <WhatsAppCta
                          variant="whatsapp"
                          size="sm"
                          className="w-full"
                          message={demoRequestMessage(subject.name)}
                          ariaLabel={`Get free Unit 1 demo for ${subject.name} on WhatsApp`}
                        >
                          📲 Get Free Demo
                        </WhatsAppCta>
                      </div>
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
          <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-7">
            <h3 className="text-xl font-bold tracking-tight">Notes Across Your B.Tech Journey</h3>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Looking for notes beyond 1st year? We also support 2nd, 3rd and 4th-year requirements
              upon request.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {YEAR_AVAILABILITY.map((year) => (
                <article
                  key={year.label}
                  className="flex h-full flex-col rounded-xl border border-border bg-background p-4 shadow-2xs transition-all duration-200 hover:border-primary/40"
                >
                  <p className="text-sm font-bold text-foreground">{year.label}</p>
                  <StatusBadge status={year.status} className="mt-2 self-start" />
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                    {year.note}
                  </p>
                  <div className="mt-auto pt-3.5">
                    {year.href ? (
                      <a
                        href={year.href}
                        className="inline-flex w-full items-center justify-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        {year.cta}
                      </a>
                    ) : (
                      <WhatsAppCta
                        variant="whatsapp"
                        size="sm"
                        className="w-full"
                        message={year.message ?? CUSTOM_NOTES.message}
                        ariaLabel={`Ask about ${year.label} notes on WhatsApp`}
                      >
                        📲 {year.cta}
                      </WhatsAppCta>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-primary/30 bg-primary-soft/30 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Notes are student-prepared for the RGPV curriculum — not official college material.
              Need a subject or branch not listed above?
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
