"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { KineticText } from "@/components/ui/kinetic-text";
import { Minus, Plus } from "lucide-react";
import { faqItems } from "@/lib/data";

export function FAQ() {
  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.35fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              FAQ
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              <KineticText
                words={[
                  { text: "Common" },
                  { text: "Questions", highlight: true },
                ]}
              />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Quick details on my stack, availability, and project timeline.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Accordion
              type="single"
              collapsible
              className="divide-y divide-border/70 border-y border-border/70"
            >
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="group border-none"
                >
                  <AccordionTrigger className="cursor-pointer py-6 text-left text-lg font-semibold tracking-tight hover:no-underline sm:text-xl [&>svg]:hidden">
                    <span className="pr-4">{item.question}</span>
                    <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border/80 bg-card/60">
                      <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                      <Minus className="absolute h-3.5 w-3.5 opacity-0 transition-transform duration-300 group-data-[state=open]:opacity-100" />
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
