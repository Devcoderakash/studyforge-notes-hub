import { CUSTOM_NOTES, REQUEST_TOPICS } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function RequestAnything() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="bg-gradient-ink relative overflow-hidden rounded-[2rem] px-6 py-12 text-ink-foreground sm:px-12 sm:py-16">
          <div
            className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
            aria-hidden
          />
          <div className="relative">
            <Reveal>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Can't find what you're looking for?
              </h2>
              <p className="font-hand mt-2 text-5xl font-bold text-primary-soft sm:text-6xl">
                Just ask.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-foreground/70 sm:text-base">
                A specific topic, a single unit, a complete subject, a programming language, a
                technical topic, a 2nd/3rd/4th-year subject, your own syllabus or exam-focused
                notes — jo chahiye, bata do.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ul className="mt-8 flex flex-wrap gap-2">
                {REQUEST_TOPICS.map((topic) => (
                  <li key={topic}>
                    <span className="inline-flex rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3.5 py-1.5 text-xs font-medium text-ink-foreground/85 transition-colors hover:border-primary-soft/40 hover:bg-ink-foreground/10">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140}>
              <WhatsAppCta message={CUSTOM_NOTES.message} size="lg" className="mt-9 w-full sm:w-auto">
                📲 Request on WhatsApp
              </WhatsAppCta>
              <p className="mt-3 text-xs text-ink-foreground/60">
                Custom notes start from {CUSTOM_NOTES.price}.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
