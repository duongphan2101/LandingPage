"use client";

import { Star } from "lucide-react";
import { testimonials } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

export function Testimonials() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background-elevated/60 border-t border-border/60"
    >
      <div className="container-tight">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 reveal">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
              05 · Đánh giá thực tế
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              Được tin dùng bởi{" "}
              <span className="text-gradient">hàng ngàn nhà sáng tạo.</span>
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            5.0 / 5.0 · Đánh giá từ người dùng sớm
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <figure
              key={t.id}
              style={{ transitionDelay: `${i * 80}ms` }}
              className={`reveal flex flex-col justify-between p-8 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-sm shadow-card ${
                i === 1 ? "md:-translate-y-3 border-primary/30" : ""
              }`}
            >
              <div>
                <div
                  className="flex gap-1 mb-6"
                  aria-label={`Đánh giá ${t.rating} trên 5`}
                >
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star
                      key={k}
                      className="h-4 w-4 fill-primary text-primary"
                      aria-hidden
                    />
                  ))}
                </div>

                <blockquote className="font-display text-lg md:text-xl leading-snug tracking-tight text-foreground">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 pt-5 border-t border-border/70 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center font-display font-bold text-primary-foreground text-sm shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">
                    {t.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
