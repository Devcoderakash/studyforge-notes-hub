import { BRAND } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { NotePreview } from "./NotePreview";
import { Reveal } from "./Reveal";

const heroCards = [
  {
    subject: "DBMS",
    topic: "Normalization",
    points: ["1NF → BCNF flow", "One running example"],
    formula: "A → B",
    accent: "violet" as const,
    className:
      "z-30 w-[68%] sm:w-[58%] rotate-[-6deg] left-0 top-4 sm:top-8",
  },
  {
    subject: "C++",
    topic: "OOP Concepts",
    points: ["4 pillars, 1 page", "Code + output"],
    formula: "class Student",
    accent: "ink" as const,
    className: "z-20 w-[64%] sm:w-[54%] rotate-[5deg] right-0 top-0",
  },
  {
    subject: "Chemistry",
    topic: "Water Treatment",
    points: ["Hardness numericals", "Softening methods"],
    formula: "1 ppm = 1 mg/L",
    accent: "lavender" as const,
    className: "z-10 w-[62%] sm:w-[52%] rotate-[9deg] right-2 bottom-0",
  },
  {
    subject: "Python",
    topic: "Functions",
    points: ["*args made easy", "List slicing"],
    formula: "def add(a,b)",
    accent: "violet" as const,
    className: "z-20 w-[60%] sm:w-[50%] rotate-[-11deg] left-2 bottom-2",
  },
];

export function Hero() {
  return (
    <section id="home" className="bg-gradient-hero relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-accent-foreground shadow-soft">
              🎓 Made for College Students
            </span>
          </Reveal>

          <Reveal delay={60}>
            <p className="mt-6 text-[0.7rem] font-bold tracking-[0.22em] text-muted-foreground uppercase">
              {BRAND.presents}
            </p>
            <p className="text-gradient mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              STUDYFORGE
            </p>
            <p className="font-hand mt-1 text-2xl text-foreground/70">{BRAND.tagline}</p>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Stop Searching.
              <br />
              <span className="text-primary">Start Studying.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Easy-to-understand handwritten notes, exam-ready material and technical resources —
              made for students, by students.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCta size="lg" className="w-full sm:w-auto">
                📲 Get Notes on WhatsApp
              </WhatsAppCta>
              <a
                href="#demo-notes"
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl border border-border bg-card px-7 text-base font-semibold shadow-soft transition-all hover:border-primary/40 hover:bg-accent sm:w-auto"
              >
                👀 Explore RGPV Notes
              </a>
            </div>

            <a
              href="#pricing"
              className="group mt-5 inline-flex w-full flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-card/90 px-5 py-4 shadow-card backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card hover:shadow-glow sm:w-auto sm:flex-row sm:px-6 sm:py-3"
            >
              <span className="bg-gradient-primary inline-flex shrink-0 rounded-full px-3 py-1.5 text-[0.65rem] font-bold tracking-wider text-primary-foreground uppercase shadow-soft">
                Starting From
              </span>
              <div className="flex flex-col items-center gap-1 sm:items-start">
                <p className="flex items-baseline gap-2 text-base font-semibold text-foreground">
                  <span aria-hidden>📚</span>
                  Notes starting at just
                  <span className="text-gradient text-2xl font-extrabold tracking-tight sm:text-3xl">₹29+</span>
                </p>
                <p className="text-xs text-muted-foreground">RGPV • Programming • Custom Notes</p>
              </div>
              <span className="hidden text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:inline-block">→</span>
            </a>

            <p className="mt-4 text-sm text-muted-foreground">
              Notes starting from ₹29+ • Simple pricing • WhatsApp ordering
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto h-[380px] w-full max-w-md sm:h-[440px]">
            {heroCards.map((card) => (
              <div
                key={card.subject}
                className={`absolute shadow-card transition-transform duration-500 hover:-translate-y-2 hover:rotate-0 ${card.className}`}
              >
                <NotePreview
                  subject={card.subject}
                  topic={card.topic}
                  points={card.points}
                  formula={card.formula}
                  accent={card.accent}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
