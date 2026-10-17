import { PROBLEMS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Problem() {
  return (
    <section className="border-t border-border/60 bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            The Semester Reality
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Tired of searching for the “right” notes?
          </h2>
          <p className="mt-2.5 text-base text-muted-foreground">
            Every semester starts with motivation, but ends with panic over unorganized material.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 70}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-lg text-foreground transition-colors group-hover:bg-primary-soft">
                  <span aria-hidden="true">{problem.icon}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">{problem.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {problem.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 rounded-xl border border-border bg-card p-4 text-center sm:p-5">
            <p className="text-sm font-medium text-foreground">
              StudyForge is designed to replace this scramble.{" "}
              <span className="font-hand text-xl font-bold text-primary">
                Simple notes. Exam-tested. Straight to your WhatsApp.
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
