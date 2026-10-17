import { STEPS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            3-Step Process
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Getting your notes is simple.
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            No complicated registration, portal logins, or app downloads. Everything is coordinated
            directly over WhatsApp.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 90}>
              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft font-mono text-sm font-bold text-primary">
                    {step.number}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">Step {i + 1}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-8 text-center text-xs text-muted-foreground sm:text-sm">
            🔒 Direct student-to-student peer assistance. No subscriptions or hidden commitments.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
