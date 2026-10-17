import { CUSTOM_NOTES, REQUEST_TOPICS } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function RequestAnything() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-ink p-7 text-ink-foreground sm:p-10">
          <div className="relative max-w-2xl">
            <Reveal>
              <span className="text-xs font-bold tracking-wider text-primary-soft uppercase">
                Custom Requests
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Can&apos;t find what you&apos;re looking for?
              </h2>
              <p className="font-hand mt-1 text-2xl font-bold text-primary-soft sm:text-3xl">
                Just ask us on WhatsApp.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-foreground/75 sm:text-sm">
                A specific topic, a single unit, a complete subject, a programming language, a
                technical topic, a 2nd/3rd/4th-year subject, your own college syllabus or
                exam-focused notes — tell us your requirement and we will prepare it.
              </p>
            </Reveal>

            <Reveal delay={80}>
              <ul className="mt-6 flex flex-wrap gap-2">
                {REQUEST_TOPICS.map((topic) => (
                  <li key={topic}>
                    <span className="inline-flex rounded-lg border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-1 text-xs font-medium text-ink-foreground/90 transition-colors hover:border-primary-soft/40 hover:bg-ink-foreground/10">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <WhatsAppCta
                  message={CUSTOM_NOTES.message}
                  variant="whatsapp"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  📲 Request on WhatsApp
                </WhatsAppCta>
                <p className="text-xs text-ink-foreground/70">
                  Custom notes start from {CUSTOM_NOTES.price}.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
