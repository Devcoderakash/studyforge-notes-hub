import { OTHER_TECH_REQUEST, PROGRAMMING_PLANS } from "@/data/studyforge";
import { PlanCard } from "./Pricing";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function Programming() {
  return (
    <section id="programming" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-3 py-1 text-[0.7rem] font-bold tracking-wide text-accent-foreground uppercase">
            Paid Notes
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Programming &amp; Developer Notes 💻
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Short, practical notes with code and output — not 3-page theory. These are paid notes
            (no free demo); pricing is shown on each card.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMING_PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 60}>
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-col items-start gap-4 rounded-3xl border border-dashed border-primary/30 bg-accent/40 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[0.7rem] font-bold tracking-widest text-primary uppercase">
                {OTHER_TECH_REQUEST.priceLabel}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{OTHER_TECH_REQUEST.text}</p>
            </div>
            <WhatsAppCta
              message={OTHER_TECH_REQUEST.message}
              variant="ink"
              size="sm"
              className="w-full shrink-0 sm:w-auto"
            >
              📲 {OTHER_TECH_REQUEST.cta}
            </WhatsAppCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
