"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

export function FAQ() {
  const sectionRef = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-border/60"
    >
      <div className="container-tight max-w-4xl">
        <div className="text-center mb-14 reveal">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
            06 · Câu hỏi thường gặp
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
            Bạn còn <span className="text-gradient">băn khoăn?</span>
          </h2>
        </div>

        <div className="glass rounded-3xl overflow-hidden shadow-card reveal divide-y divide-border/70">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div key={faq.q}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-6 text-left hover:bg-muted/35 transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-primary shrink-0">
                        0{index + 1}
                      </span>
                      <span className="font-display text-base sm:text-lg font-semibold text-foreground">
                        {faq.q}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 h-8 w-8 rounded-full border border-border flex items-center justify-center transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-primary text-primary-foreground border-primary" : "text-muted-foreground"
                      }`}
                      aria-hidden
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="accordion-panel"
                  data-open={isOpen}
                >
                  <div className="accordion-inner">
                    <p className="px-6 sm:px-8 pb-6 pl-14 sm:pl-[4.75rem] text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
