import { useState } from "react";
import { BRAND } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";
import { NotePreview } from "./NotePreview";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const heroCards = [
  {
    subject: "DBMS",
    topic: "Normalization (1NF to BCNF)",
    points: [
      "1NF → 2NF → 3NF → BCNF flow",
      "One running student database example",
      "Lossless decomposition checklist",
    ],
    formula: "R = (A, B, C) ; A → B",
    accent: "violet" as const,
  },
  {
    subject: "C++",
    topic: "OOP Core Principles",
    points: [
      "4 pillars summarized on 1 page",
      "Short runnable code snippet + output",
      "Constructor overloading cheat sheet",
    ],
    formula: "class Student : public Person",
    accent: "ink" as const,
  },
  {
    subject: "Chemistry",
    topic: "Water Analysis & Treatment",
    points: [
      "EDTA hardness determination numericals",
      "Ion exchange vs zeolite comparison",
      "Exact RGPV exam answer format",
    ],
    formula: "1 ppm = 1 mg/L = 0.1 °Fr",
    accent: "lavender" as const,
  },
  {
    subject: "Python",
    topic: "Functions & Slicing",
    points: [
      "*args and **kwargs with clear examples",
      "Negative index list slicing diagram",
      "Common viva pitfalls and quick tips",
    ],
    formula: "def solve(*args, **kwargs)",
    accent: "violet" as const,
  },
];

export function Hero() {
  const [activeSubject, setActiveSubject] = useState(0);
  const activeCard = heroCards[activeSubject] ?? heroCards[0]!;

  return (
    <section
      id="home"
      className="bg-gradient-hero relative overflow-hidden pt-24 pb-14 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground/80 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-whatsapp" aria-hidden="true" />
              <span>SISTec &amp; RGPV · First-Year Academic Hub</span>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-5">
              <p className="text-[0.65rem] font-bold tracking-[0.2em] text-muted-foreground uppercase">
                {BRAND.presents}
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
                  Study<span className="text-primary">Forge</span>
                </span>
                <span className="font-hand text-xl text-primary/80">— {BRAND.tagline}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-4 text-3xl leading-[1.12] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-5xl">
              Stop searching through random PDFs.
              <span className="mt-1 block text-primary">Start studying with clear notes.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Easy-to-understand handwritten notes, syllabus-mapped modules, and practical coding
              resources — made for students, by students.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCta size="lg" className="w-full sm:w-auto">
                📲 Get Notes on WhatsApp
              </WhatsAppCta>
              <a
                href="#demo-notes"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 text-sm font-semibold shadow-xs transition-colors hover:border-primary/40 hover:bg-accent sm:w-auto"
              >
                👀 Explore RGPV Notes
              </a>
            </div>
            <a
              href="#pricing"
              className="group mt-5 inline-flex w-full flex-col items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-xs transition-colors hover:border-primary/40 sm:w-auto sm:flex-row sm:px-5"
            >
              <span className="inline-flex shrink-0 rounded-md bg-primary-soft px-2.5 py-1 text-xs font-bold tracking-wide text-primary uppercase">
                Starting From
              </span>
              <div className="flex flex-col items-center gap-0.5 sm:items-start">
                <p className="flex items-baseline gap-1.5 text-sm font-semibold text-foreground">
                  <span aria-hidden="true">📚</span>
                  Notes starting at just
                  <span className="text-lg font-extrabold tracking-tight text-primary">₹29+</span>
                </p>
                <p className="text-xs text-muted-foreground">RGPV • Programming • Custom Notes</p>
              </div>
              <span className="hidden text-muted-foreground transition-transform group-hover:translate-x-0.5 sm:inline-block">→</span>
            </a>

            <p className="mt-3 text-xs text-muted-foreground">
              Notes starting from ₹29+ • Free Unit 1 demo for RGPV subjects • WhatsApp ordering
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="mx-auto w-full max-w-md">
            {/* Subject preview switcher */}
            <div className="mb-3 flex items-center justify-between gap-1 rounded-xl border border-border bg-card/80 p-1 shadow-xs">
              {heroCards.map((c, i) => (
                <button
                  key={c.subject}
                  type="button"
                  onClick={() => setActiveSubject(i)}
                  className={cn(
                    "flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all",
                    activeSubject === i
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {c.subject}
                </button>
              ))}
            </div>

            {/* Notebook sample view */}
            <div className="relative">
              {/* Stacked sheet depth illusion */}
              <div
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-xl border border-border/70 bg-secondary/70 shadow-xs"
                aria-hidden="true"
              />
              <div className="relative z-10 rounded-xl shadow-card transition-all duration-300">
                <NotePreview
                  subject={activeCard.subject}
                  topic={activeCard.topic}
                  points={activeCard.points}
                  formula={activeCard.formula}
                  accent={activeCard.accent}
                  size="md"
                />
              </div>
            </div>

            <p className="mt-3 text-center text-xs text-muted-foreground">
              👆 Tap a subject to preview actual handwritten notes structure
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
