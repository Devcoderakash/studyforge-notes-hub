import { FEATURES } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Solution() {
  return (
    <section className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Notes that actually make sense.
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            No bakwaas. Just notes that actually make sense.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 60}>
              <article className="group h-full rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-xl transition-transform duration-300 group-hover:scale-105">
                  <span aria-hidden>{feature.icon}</span>
                </span>
                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
