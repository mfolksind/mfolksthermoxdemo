"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/brand/Eyebrow";
import { buttonVariants } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    id: "moq",
    question: "What are your minimum order quantities?",
    answer:
      "Wires ship on 15 kg spools or 250 kg drums starting at 100 kg per grade. Powders come in 5 kg and 25 kg sealed pails.",
  },
  {
    id: "certs",
    question: "Which quality standards do you meet?",
    answer:
      "All batches are made under ISO 9001:2015 and tested to ASTM B833, AWS C2.25, and ISO 14919, with test certificates included.",
  },
  {
    id: "selection",
    question: "Should we use wire or powder?",
    answer:
      "Use wire (Zinc, Aluminium, NiCr) for fast corrosion protection and buildup. Use powder (Carbides, Ceramics) with HVOF or plasma for heavy wear and heat.",
  },
  {
    id: "plants",
    question: "Do you supply complete spray booths?",
    answer:
      "Yes. We build and install full coating setups—booths, dust collectors, robotics, and spray consoles.",
  },
  {
    id: "lead-time",
    question: "How fast do you ship?",
    answer:
      "Stocked wires and powders ship in 3 to 5 business days. Custom alloys and full plant setups take 4 to 8 weeks.",
  },
];

export function FaqSection() {
  const [openItem, setOpenItem] = React.useState<string[]>(["moq"]);

  return (
    <section
      id="faq"
      className="py-20 md:py-24 bg-white border-t border-border/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column — Clean & Cardless */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow label="FAQ" />
            <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              <span className="text-[#0B1221]">Technical </span>
              <span className="text-[#000080]">Answers.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4D5B6E] max-w-sm">
              Common questions on orders, standards, and delivery.
            </p>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-7 rounded-full border-[#000080] text-[#000080] hover:bg-[#000080] hover:text-white px-6 h-10 font-semibold group inline-flex items-center"
              )}
            >
              Contact Engineering
              <ArrowRight className="ml-2 h-4 w-4 text-[#189947] group-hover:text-white transition-colors" />
            </a>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-7">
            <Accordion
              value={openItem}
              onValueChange={setOpenItem}
              className="w-full"
            >
              {faqs.map((faq) => {
                const isOpen = openItem.includes(faq.id);
                return (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className={cn(
                      "border-b border-border transition-all",
                      isOpen && "border-l-2 border-l-[#189947] pl-4"
                    )}
                  >
                    <AccordionTrigger className="py-5 text-left font-heading text-base sm:text-lg font-semibold text-[#0B1221] hover:text-[#000080] hover:no-underline transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base leading-relaxed text-[#4D5B6E] pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
