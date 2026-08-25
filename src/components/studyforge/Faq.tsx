import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/data/studyforge";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="overflow-hidden rounded-3xl border border-border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="py-5 text-left text-sm font-semibold hover:no-underline sm:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
