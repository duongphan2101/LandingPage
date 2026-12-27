"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Rotate3d } from "lucide-react";
import Image from "next/image";
import heroDevice from "@/assets/hero-device.webp";
import {
  chassisFinishes,
  hingeModes,
  storyChapters,
  type ChassisFinish,
  type HingeMode,
} from "@/data/content";

const Book5Scene = dynamic(
  () => import("./three/Book5Scene").then((m) => m.Book5Scene),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full flex items-center justify-center p-8 lg:justify-end lg:pr-20">
        <div className="relative max-w-md lg:max-w-lg w-full rounded-3xl overflow-hidden opacity-85">
          <Image
            src={heroDevice}
            alt="Samsung Galaxy Book5 Pro 360"
            priority
            className="w-full h-auto"
          />
        </div>
      </div>
    ),
  }
);

interface ScrollStageProps {
  finish: ChassisFinish;
  onFinishChange: (finish: ChassisFinish) => void;
  isDark: boolean;
}

export function ScrollStage({ finish, onFinishChange, isDark }: ScrollStageProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0);
  const angleOutputRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [forcedMode, setForcedMode] = useState<HingeMode["id"] | null>(null);

  const updateScroll = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const raw = -rect.top / scrollable;
    const p = Math.max(0, Math.min(1, raw));
    progressRef.current = p;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleY(${p})`;
    }

    let nextIdx = 0;
    for (let i = 0; i < storyChapters.length; i++) {
      const [start, end] = storyChapters[i].range;
      if (p >= start && (p < end || i === storyChapters.length - 1)) {
        nextIdx = i;
        break;
      }
    }
    setActiveIndex((prev) => {
      if (prev !== nextIdx && nextIdx !== 2) {
        setForcedMode(null);
      }
      return prev === nextIdx ? prev : nextIdx;
    });
  }, []);

  useEffect(() => {
    updateScroll();
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateScroll();
          ticking = false;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [updateScroll]);

  const jumpToChapter = (index: number) => {
    const el = stageRef.current;
    if (!el) return;
    const [start, end] = storyChapters[index].range;
    const targetProgress = index === 0 ? 0 : (start + end) * 0.45;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = el.offsetTop + scrollable * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const activeChapter = storyChapters[activeIndex];
  const isRightAligned = activeChapter.align === "right";

  return (
    <section
      id="top"
      ref={stageRef}
      aria-label="Hành trình khám phá 3D Galaxy Book5 Pro 360"
      className="relative h-[360vh] md:h-[440vh] w-full bg-stage"
    >
      {/* Sticky full-viewport WebGL storytelling stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Subtle studio architectural grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-hairline-grid opacity-55 dark:opacity-40"
          aria-hidden
        />

        {/* Ambient Three.js canvas layer */}
        <div className="absolute inset-0 z-10">
          <Book5Scene
            progressRef={progressRef}
            finish={finish}
            isDark={isDark}
            forcedMode={forcedMode}
            angleOutputRef={angleOutputRef}
          />
        </div>

        {/* Directional readability scrims — ensure WCAG AA+ text contrast against 3D canvas */}
        <div
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block transition-opacity duration-500"
          style={{
            background: isRightAligned
              ? "var(--surface-scrim-right)"
              : "var(--surface-scrim)",
            opacity: 0.78,
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] z-20 lg:hidden"
          style={{
            background: isDark
              ? "linear-gradient(0deg, hsl(222 38% 4% / 0.94) 0%, hsl(222 38% 4% / 0.68) 65%, transparent 100%)"
              : "linear-gradient(0deg, hsl(220 28% 97% / 0.95) 0%, hsl(220 28% 97% / 0.75) 65%, transparent 100%)",
          }}
          aria-hidden
        />

        {/* Narrative chapter content layer */}
        <div className="relative z-30 h-full container-tight flex flex-col justify-end lg:justify-center pb-24 lg:pb-0 pointer-events-none">
          <div
            className={`w-full max-w-[33rem] transition-all duration-700 ease-[var(--transition-smooth)] pointer-events-auto ${
              isRightAligned ? "lg:ml-auto" : "lg:mr-auto"
            }`}
          >
            {storyChapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={chapter.id}
                  aria-hidden={!isActive}
                  className={`${
                    isActive
                      ? "opacity-100 translate-y-0 relative"
                      : "opacity-0 translate-y-5 pointer-events-none absolute inset-0 invisible"
                  } transition-all duration-500 ease-[var(--transition-smooth)]`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-primary">
                      {chapter.index} / 0{storyChapters.length}
                    </span>
                    <span className="h-px w-8 bg-primary/50" aria-hidden />
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      {chapter.eyebrow}
                    </span>
                  </div>

                  {idx === 0 ? (
                    <h1 className="font-display text-4xl sm:text-5xl xl:text-[4rem] font-bold tracking-[-0.03em] leading-[1.03] text-foreground">
                      {chapter.title}
                      <span className="block text-gradient mt-1">
                        {chapter.highlight}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="font-display text-3xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-foreground">
                      {chapter.title}
                      <span className="block text-gradient mt-1">
                        {chapter.highlight}
                      </span>
                    </h2>
                  )}

                  <p className="mt-5 text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed max-w-lg">
                    {chapter.description}
                  </p>

                  {/* Interactive 360° Hinge Mode controls in chapter 03 */}
                  {chapter.id === "hinge" && (
                    <div
                      className="mt-6 flex flex-wrap gap-2"
                      role="group"
                      aria-label="Chọn góc gập bản lề 360 độ"
                    >
                      {hingeModes.map((mode) => {
                        const selected = forcedMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() =>
                              setForcedMode(selected ? null : mode.id)
                            }
                            aria-pressed={selected}
                            className={`px-3.5 py-2 rounded-full text-xs font-mono tracking-wide border transition-all cursor-pointer ${
                              selected
                                ? "bg-primary text-primary-foreground border-primary shadow-glow"
                                : "glass text-foreground hover:border-primary/50"
                            }`}
                          >
                            {mode.label} · {mode.angleDeg}°
                          </button>
                        );
                      })}
                      {forcedMode && (
                        <p className="w-full text-xs text-muted-foreground mt-1">
                          {hingeModes.find((m) => m.id === forcedMode)?.desc}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Headline CTA buttons on Chapter 01 & 05 */}
                  {(idx === 0 || idx === storyChapters.length - 1) && (
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-elegant hover:opacity-92 transition-opacity"
                      >
                        Đặt mua ngay
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <a
                        href={idx === 0 ? "#demo" : "#specs"}
                        className="inline-flex items-center justify-center h-11 px-5 rounded-full glass text-foreground font-medium text-sm hover:border-primary/50 transition-colors"
                      >
                        {idx === 0 ? "Xem video demo" : "Xem thông số đầy đủ"}
                      </a>
                    </div>
                  )}

                  {/* Compact technical telemetry row */}
                  <dl className="mt-7 pt-5 border-t border-border/70 grid grid-cols-3 gap-4 max-w-md">
                    {chapter.telemetry.map((item) => (
                      <div key={item.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          {item.label}
                        </dt>
                        <dd className="font-display text-lg sm:text-xl font-bold text-foreground mt-0.5">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right-edge Chapter Rail (desktop) */}
        <nav
          aria-label="Điều hướng chương cuộn 3D"
          className="hidden md:flex fixed-none absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
        >
          <div className="relative h-32 w-[2px] rounded-full bg-border overflow-hidden">
            <div
              ref={progressBarRef}
              className="w-full h-full bg-gradient-primary origin-top transition-transform duration-100"
              style={{ transform: "scaleY(0)" }}
            />
          </div>
          <ol className="flex flex-col gap-2">
            {storyChapters.map((c, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Chuyển đến chương ${c.index}: ${c.eyebrow}`}
                    aria-current={active ? "step" : undefined}
                    className={`font-mono text-[11px] h-7 w-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground shadow-glow font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {c.index}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Bottom Studio HUD Bar */}
        <div className="absolute inset-x-0 bottom-4 sm:bottom-6 z-40 pointer-events-none">
          <div className="container-tight flex items-center justify-between gap-3">
            {/* Live Hinge Angle Telemetry */}
            <div className="glass rounded-full px-3.5 py-2 flex items-center gap-2 pointer-events-auto">
              <Rotate3d className="h-3.5 w-3.5 text-primary" aria-hidden />
              <span className="font-mono text-[11px] text-muted-foreground hidden sm:inline">
                Góc bản lề
              </span>
              <span
                ref={angleOutputRef}
                className="font-mono text-xs font-semibold text-foreground tabular-nums min-w-[2.6rem] text-right"
              >
                112°
              </span>
            </div>

            {/* Real-time 3D Chassis Finish Switcher */}
            <div
              className="glass rounded-full p-1 flex items-center gap-1 pointer-events-auto"
              role="group"
              aria-label="Chọn màu vỏ nhôm 3D"
            >
              {chassisFinishes.map((opt) => {
                const selected = finish === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onFinishChange(opt.id)}
                    aria-pressed={selected}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      selected
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-white/40"
                      style={{ backgroundColor: opt.swatch }}
                      aria-hidden
                    />
                    <span className="hidden sm:inline">{opt.label}</span>
                    <span className="sm:hidden">
                      {opt.id === "gray" ? "Xám" : "Bạc"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Scroll prompt / jump CTA */}
            <button
              type="button"
              onClick={() =>
                activeIndex < storyChapters.length - 1
                  ? jumpToChapter(activeIndex + 1)
                  : document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" })
              }
              className="glass rounded-full px-3.5 py-2 hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors pointer-events-auto cursor-pointer"
            >
              <span>
                {activeIndex < storyChapters.length - 1
                  ? "Cuộn khám phá"
                  : "Xem tiếp"}
              </span>
              <span className="relative h-3.5 w-3.5 overflow-hidden flex items-center justify-center">
                <ArrowDown className="h-3.5 w-3.5 animate-scroll-line" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
