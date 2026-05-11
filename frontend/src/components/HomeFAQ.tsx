import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangContext";

export function HomeFAQ() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-5xl px-5 md:px-8 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="chip-soft">{t.faq.chip}</span>
        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.05]">
          {t.faq.title}
        </h2>
      </motion.div>
      <Accordion type="single" collapsible className="mt-10">
        {t.faq.items.map((item, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-border">
            <AccordionTrigger className="text-left text-base md:text-lg font-semibold py-5 hover:text-primary transition">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-sm md:text-base leading-relaxed pb-5">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
