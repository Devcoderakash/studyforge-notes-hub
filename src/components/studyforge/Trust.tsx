import { TRUST_POINTS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Trust() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Made for students. By students.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            StudyForge is built around one simple idea: students shouldn't have to waste hours
            searching for understandable study material.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {TRUST_POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 80}>
              <article className="h-full rounded-3xl border border-border bg-card p-7 shadow-soft">
                <h3 className="text-base font-bold text-primary">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
