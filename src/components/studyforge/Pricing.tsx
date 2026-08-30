import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CUSTOM_NOTES, FIRST_YEAR_PLANS, type PriceCard } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function PlanCard({ plan }: { plan: PriceCard }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 sm:p-7",
        plan.featured
          ? "border-primary/40 bg-card shadow-card ring-1 ring-primary/20"
          : "border-border bg-card shadow-soft hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-bold">{plan.name}</h3>
        {plan.badge ? (
          <span className="bg-gradient-primary inline-flex shrink-0 rounded-full px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-primary-foreground uppercase">
            {plan.badge}
          </span>
        ) : null}
      </div>

      <div className="mt-4">
        <p className="flex items-baseline gap-2">
          {plan.originalPrice ? (
            <span className="text-lg font-bold text-muted-foreground line-through">
              {plan.originalPrice}
            </span>
          ) : null}
          <span className="text-3xl font-extrabold tracking-tight">{plan.price}</span>
        </p>
        {plan.priceNote ? (
          <span className="mt-2 inline-flex rounded-full bg-primary-soft px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-accent-foreground uppercase">
            {plan.priceNote}
          </span>
        ) : null}
        {plan.originalPrice ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Regular price {plan.originalPrice} — limited-time launch offer.
          </p>
        ) : null}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>

      {plan.points?.length ? (
        <ul className="mt-5 space-y-2">
          {plan.points.map((point) => (
            <li key={point} className="flex gap-2 text-sm text-foreground/80">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-6">
        <WhatsAppCta
          message={plan.message}
          variant={plan.featured ? "primary" : "outline"}
          size="lg"
          className="w-full"
          ariaLabel={`${plan.cta} — ${plan.name}, ${plan.price}`}
        >
          {plan.cta}
        </WhatsAppCta>
      </div>
    </article>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Simple Pricing. Choose What You Need.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Check the free Unit 1 demo of any RGPV subject first, then pick the package you need —
            everything is handled on WhatsApp.
          </p>
        </Reveal>

        <h3 className="mt-10 text-sm font-bold tracking-widest text-primary uppercase">
          1st Year Notes
        </h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FIRST_YEAR_PLANS.map((plan, i) => (
            <Reveal
              key={plan.id}
              delay={i * 60}
              className={plan.featured ? "sm:col-span-2 lg:col-span-1" : ""}
            >
              <PlanCard plan={plan} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="bg-gradient-ink mt-6 flex flex-col gap-5 rounded-3xl px-6 py-8 text-ink-foreground sm:px-9 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                {CUSTOM_NOTES.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">
                {CUSTOM_NOTES.description}
              </p>
              <p className="mt-4 text-sm text-ink-foreground/70">
                {CUSTOM_NOTES.priceLabel}{" "}
                <span className="text-2xl font-extrabold text-primary-soft">
                  {CUSTOM_NOTES.price}
                </span>
              </p>
            </div>
            <WhatsAppCta
              message={CUSTOM_NOTES.message}
              size="lg"
              className="w-full shrink-0 lg:w-auto"
            >
              📲 {CUSTOM_NOTES.cta}
            </WhatsAppCta>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
