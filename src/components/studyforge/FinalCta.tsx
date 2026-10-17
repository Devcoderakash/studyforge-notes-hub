import { BRAND } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-xs sm:px-12 sm:py-16">
          <Reveal>
            <span className="text-xs font-bold tracking-wider text-primary uppercase">
              Ready to Study?
            </span>
            <h2 className="mx-auto mt-2 max-w-2xl text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Your next exam doesn&apos;t need another random PDF.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-xs text-muted-foreground sm:text-base">
              Tell us what you&apos;re preparing for. We&apos;ll help you get the right handwritten
              notes on WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppCta size="md" className="w-full sm:w-auto">
                📲 Get Notes on WhatsApp
              </WhatsAppCta>
              <a
                href="#demo-notes"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-background px-5 text-sm font-semibold transition-colors hover:border-primary/40 hover:bg-accent"
              >
                👀 View Sample Demos
              </a>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-8 border-t border-border/60 pt-6">
              <p className="text-base font-extrabold tracking-tight text-foreground">
                {BRAND.name}
              </p>
              <p className="font-hand text-xl text-primary/80">{BRAND.tagline}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
