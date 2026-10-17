import { Check, Code2 } from "lucide-react";
import { OTHER_TECH_REQUEST, PROGRAMMING_PLANS, type PriceCard } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

function DevNoteCard({ plan }: { plan: PriceCard }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
            <Code2 className="h-3.5 w-3.5 text-primary" />
            {plan.name}
          </span>
        </div>
        <span className="text-xl font-extrabold tracking-tight text-foreground">{plan.price}</span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {plan.description}
      </p>

      {plan.points?.length ? (
        <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
          {plan.points.map((point) => (
            <li key={point} className="flex gap-2 text-xs text-foreground/85 sm:text-sm">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-whatsapp" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-5">
        <WhatsAppCta
          message={plan.message}
          variant="outline"
          size="sm"
          className="w-full font-semibold hover:border-primary/50 hover:bg-primary-soft/50"
          ariaLabel={`${plan.cta} — ${plan.name}, ${plan.price}`}
        >
          {plan.cta}
        </WhatsAppCta>
      </div>
    </article>
  );
}

export function Programming() {
  return (
    <section id="programming" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="inline-flex items-center rounded-md bg-secondary px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            Developer Series
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Programming &amp; Developer Notes
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            Short, practical notes with runnable code and output — not 3-page theory. These are paid
            developer guides.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMING_PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 60}>
              <DevNoteCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-primary/30 bg-muted/30 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {OTHER_TECH_REQUEST.priceLabel}
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {OTHER_TECH_REQUEST.text}
              </p>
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
