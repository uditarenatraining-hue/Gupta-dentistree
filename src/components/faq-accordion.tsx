import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQItem } from "@/data/faqs";

export function FaqAccordion({
  items,
  defaultValue = "faq-0",
}: {
  items: FAQItem[];
  defaultValue?: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultValue}
      className="space-y-3"
    >
      {items.map((faq, idx) => (
        <AccordionItem key={faq.question} value={`faq-${idx}`}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
