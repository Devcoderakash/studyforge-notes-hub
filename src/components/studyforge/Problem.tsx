import { PROBLEMS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Problem() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Tired of searching for the “right” notes?
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Every semester starts with the same problem.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 70}>
              <article className="group h-full rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-secondary text-xl transition-colors group-hover:border-primary/30 group-hover:bg-primary/10"
                  aria-hidden
                >
                  {problem.icon}
                </span>
                <h3 className="mt-4 text-base font-bold">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{problem.text}</p>
              </article>

            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="font-hand mt-10 text-center text-3xl font-bold text-primary sm:text-4xl">
            So we made it simple.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
