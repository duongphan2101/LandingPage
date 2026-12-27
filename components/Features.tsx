"use client";

import {
  Battery,
  Cpu,
  Monitor,
  PenTool,
  RotateCw,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

const ICON_MAP: Record<string, LucideIcon> = {
  Cpu,
  Monitor,
  RotateCw,
  PenTool,
  Battery,
  Smartphone,
};

export function Features() {
  const sectionRef = useReveal<HTMLElement>();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-border/60"
    >
      <div className="container-tight">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 reveal">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
              02 · Tính năng cốt lõi
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              Được chế tác cho{" "}
              <span className="text-gradient">người sáng tạo.</span>
            </h2>
          </div>
          <p className="text-base text-muted-foreground max-w-md leading-relaxed">
            Sáu trụ cột kỹ thuật giúp Galaxy Book5 Pro 360 vận hành liền mạch từ
            phòng thu, giảng đường đến những chuyến công tác dài ngày.
          </p>
        </div>

        {/* Asymmetric Bento Layout: 2 featured 3-col cards + 4 crisp supporting cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-5">
          {features.map((f, idx) => {
            const Icon = ICON_MAP[f.icon] ?? Sparkles;
            const spanClass = f.featured ? "lg:col-span-3" : "lg:col-span-3 xl:col-span-3";
            const isHeroPair = idx < 2;

            return (
              <article
                key={f.title}
                onPointerMove={handlePointerMove}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                className={`reveal bento-card glass rounded-3xl p-7 md:p-8 flex flex-col justify-between shadow-card ${
                  isHeroPair ? "lg:col-span-3 min-h-[17rem]" : `${spanClass} lg:col-span-3 xl:col-span-3`
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted-foreground border border-border rounded-full px-3 py-1">
                      {f.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight mb-3">
                    {f.title}
                  </h3>
                  <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>

                {isHeroPair && (
                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    <span>{idx === 0 ? "Intel AI Boost NPU" : "HDR · Touch · 120Hz"}</span>
                    <span>0{idx + 1}</span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
