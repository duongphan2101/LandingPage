"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import { demoHighlights } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

export function DemoVideo() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-t border-border/60"
    >
      <div className="container-tight">
        <div className="max-w-2xl mx-auto text-center mb-14 reveal">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
            04 · Trải nghiệm thực tế
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
            Galaxy Book5 Pro 360{" "}
            <span className="text-gradient">trong hành động.</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Quan sát độ mượt màn hình AMOLED 3K, cơ chế gập 360° và khả năng vẽ
            tự nhiên bằng S Pen qua video giới thiệu chính thức.
          </p>
        </div>

        <div className="reveal relative rounded-[1.75rem] p-2 sm:p-3 glass shadow-elegant">
          <div className="overflow-hidden rounded-[1.25rem] bg-background">
            <LiteYouTubeEmbed
              id="rwxposMAV-w"
              title="Samsung Galaxy Book5 Pro 360 Demo"
              poster="maxresdefault"
              noCookie
            />
          </div>
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4 reveal">
          {demoHighlights.map((item) => (
            <div
              key={item.time}
              className="glass rounded-2xl px-5 py-4 flex items-center gap-4"
            >
              <span className="font-mono text-xs font-semibold text-primary shrink-0">
                {item.time}
              </span>
              <span className="text-sm text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
