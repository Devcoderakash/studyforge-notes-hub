import { FEATURES } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Solution() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            Our Approach
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Notes that actually make sense.
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            No filler paragraphs or copy-pasted slides. Every topic is structured for quick
            understanding and high exam recall.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 50}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-lg text-primary transition-transform duration-200 group-hover:scale-105">
                  <span aria-hidden="true">{feature.icon}</span>
                </div>
                <h3 className="mt-3.5 text-base font-bold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {feature.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
