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
    <section id="faq" className="border-t border-border/60 bg-muted/20 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center sm:text-left">
          <span className="text-xs font-bold tracking-wider text-primary uppercase">
            Got Questions?
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            Everything you need to know about StudyForge notes, demos, and delivery.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
            <Accordion type="single" collapsible className="divide-y divide-border">
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`} className="border-none px-5 sm:px-6">
                  <AccordionTrigger className="py-4 text-left text-sm font-semibold text-foreground hover:no-underline hover:text-primary sm:text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
