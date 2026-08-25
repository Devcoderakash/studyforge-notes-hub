import { BRAND } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="bg-gradient-hero relative overflow-hidden rounded-[2rem] border border-border px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
              Your next exam doesn't need another random PDF.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
              Tell us what you're studying. We'll help you find the right notes.
            </p>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <WhatsAppCta size="lg" className="w-full sm:w-auto">
                📲 Get Notes
              </WhatsAppCta>
              <a
                href="#demo-notes"
                className="inline-flex h-14 w-full items-center justify-center rounded-2xl border border-border bg-card px-7 text-base font-semibold shadow-soft transition-all hover:border-primary/40 hover:bg-accent sm:w-auto"
              >
                👀 View Demo
              </a>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10">
              <p className="text-lg font-extrabold tracking-tight">{BRAND.name}</p>
              <p className="font-hand text-2xl text-muted-foreground">{BRAND.tagline}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
