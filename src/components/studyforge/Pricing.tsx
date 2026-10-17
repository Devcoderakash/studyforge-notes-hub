import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CUSTOM_NOTES, FIRST_YEAR_PLANS, type PriceCard } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function PlanCard({ plan }: { plan: PriceCard }) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl border p-6 transition-all duration-200",
        plan.featured
          ? "border-primary bg-card shadow-sm"
          : "border-border bg-card shadow-xs hover:border-primary/40 hover:shadow-sm",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-bold text-foreground">{plan.name}</h3>
        {plan.badge ? (
          <span className="inline-flex shrink-0 rounded-md bg-primary px-2.5 py-0.5 text-xs font-semibold tracking-wide text-primary-foreground">
            {plan.badge}
          </span>
        ) : null}
      </div>

      <div className="mt-4">
        <div className="flex items-baseline gap-2">
          {plan.originalPrice ? (
            <span className="text-sm font-semibold text-muted-foreground line-through">
              {plan.originalPrice}
            </span>
          ) : null}
          <span className="text-3xl font-extrabold tracking-tight text-foreground">
            {plan.price}
          </span>
        </div>
        {plan.priceNote ? (
          <span className="mt-2 inline-flex rounded-md bg-primary-soft px-2 py-0.5 text-xs font-semibold text-accent-foreground">
            {plan.priceNote}
          </span>
        ) : null}
        {plan.originalPrice ? (
          <p className="mt-1.5 text-xs text-muted-foreground">
            Regular price {plan.originalPrice} — limited-time launch offer.
          </p>
        ) : null}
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

      <div className="mt-auto pt-6">
        <WhatsAppCta
          message={plan.message}
          variant={plan.featured ? "primary" : "outline"}
          size="md"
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
    <section id="pricing" className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            Fair &amp; Affordable
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Simple Pricing. Choose What You Need.
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            Check the free Unit 1 demo for any RGPV subject first, then pick the package you need —
            delivered directly on WhatsApp.
          </p>
        </Reveal>

        <div className="mt-8">
          <h3 className="text-xs font-bold tracking-wider text-primary uppercase">
            1st Year Semester Packages
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-col gap-5 rounded-2xl bg-ink p-6 text-ink-foreground sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-bold tracking-wider text-primary-soft uppercase">
                Custom Study Material
              </span>
              <h3 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {CUSTOM_NOTES.heading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-foreground/75 sm:text-sm">
                {CUSTOM_NOTES.description}
              </p>
              <p className="mt-3 text-xs text-ink-foreground/80 sm:text-sm">
                {CUSTOM_NOTES.priceLabel}{" "}
                <span className="text-xl font-extrabold text-primary-soft">
                  {CUSTOM_NOTES.price}
                </span>
              </p>
            </div>
            <WhatsAppCta
              message={CUSTOM_NOTES.message}
              variant="whatsapp"
              size="md"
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
