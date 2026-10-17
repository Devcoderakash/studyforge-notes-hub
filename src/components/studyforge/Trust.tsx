import { ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { TRUST_POINTS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

const icons = [Sparkles, ShieldCheck, UserCheck];

export function Trust() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-10">
          <Reveal className="text-center">
            <span className="text-xs font-bold tracking-wider text-primary uppercase">
              Student-First Standards
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Made for students. By students.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
              StudyForge exists to eliminate the late-night exam panic caused by cryptic textbooks
              and fragmented Telegram files.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {TRUST_POINTS.map((point, i) => {
              const Icon = icons[i] ?? Sparkles;
              return (
                <Reveal key={point.title} delay={i * 80}>
                  <div className="flex h-full flex-col rounded-xl border border-border/80 bg-background/50 p-5 text-center transition-colors hover:border-primary/40">
                    <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-foreground">{point.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {point.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
