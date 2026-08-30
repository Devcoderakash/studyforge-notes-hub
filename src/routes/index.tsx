import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/studyforge/Navbar";
import { Hero } from "@/components/studyforge/Hero";
import { Problem } from "@/components/studyforge/Problem";
import { Solution } from "@/components/studyforge/Solution";
import { Subjects } from "@/components/studyforge/Subjects";
import { DemoNotes } from "@/components/studyforge/DemoNotes";
import { Pricing } from "@/components/studyforge/Pricing";
import { Programming } from "@/components/studyforge/Programming";
import { RequestAnything } from "@/components/studyforge/RequestAnything";
import { HowItWorks } from "@/components/studyforge/HowItWorks";
import { Trust } from "@/components/studyforge/Trust";
import { Faq } from "@/components/studyforge/Faq";
import { FinalCta } from "@/components/studyforge/FinalCta";
import { Footer } from "@/components/studyforge/Footer";
import { WhatsAppFloat } from "@/components/studyforge/WhatsAppFloat";

const TITLE = "StudyForge — Handwritten, Easy & Exam-Ready Notes";
const DESCRIPTION =
  "StudyForge provides easy-language handwritten and exam-ready study notes for B.Tech students, plus Python, C/C++ and custom notes on request.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "college notes, handwritten notes, RGPV notes, SISTec notes, CSE notes, engineering notes, programming notes, exam notes, student notes, StudyForge",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Subjects />
        <DemoNotes />
        <Pricing />
        <Programming />
        <RequestAnything />
        <HowItWorks />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
