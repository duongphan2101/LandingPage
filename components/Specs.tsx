"use client";

import { useState } from "react";
import {
  chassisFinishes,
  specCategories,
  specs,
  type ChassisFinish,
} from "@/data/content";
import { useReveal } from "@/hooks/useReveal";

interface SpecsProps {
  finish: ChassisFinish;
  onFinishChange: (finish: ChassisFinish) => void;
}

export function Specs({ finish, onFinishChange }: SpecsProps) {
  const sectionRef = useReveal<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredSpecs =
    activeCategory === "all"
      ? specs
      : specs.filter((s) => s.category === activeCategory);

  const finishPalette =
    chassisFinishes.find((f) => f.id === finish) ?? chassisFinishes[0];

  return (
    <section
      id="specs"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background-elevated/60 border-t border-border/60"
    >
      <div className="container-tight">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Sticky left architectural blueprint */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 reveal">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
              03 · Thông số kỹ thuật
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
              Sức mạnh trong{" "}
              <span className="text-gradient">thân máy 12.8mm.</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Gia công nhôm nguyên khối chuẩn xác từng milimét, tối ưu tản nhiệt
              êm ái cho Core Ultra 7 Series 2 trong trọng lượng chỉ 1.69 kg.
            </p>

            {/* Architectural Chassis SVG Blueprint synced to 3D finish */}
            <div className="mt-8 glass rounded-3xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Bản vẽ khung máy
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label="Đổi màu khung bản vẽ">
                  {chassisFinishes.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onFinishChange(opt.id)}
                      aria-label={opt.label}
                      aria-pressed={finish === opt.id}
                      className={`h-5 w-5 rounded-full border-2 transition-transform cursor-pointer ${
                        finish === opt.id
                          ? "border-primary scale-110"
                          : "border-border hover:scale-105"
                      }`}
                      style={{ backgroundColor: opt.swatch }}
                    />
                  ))}
                </div>
              </div>

              <svg
                viewBox="0 0 360 190"
                className="w-full h-auto"
                role="img"
                aria-label="Sơ đồ kích thước Galaxy Book5 Pro 360: rộng 355.4 mm, sâu 252.2 mm, dày 12.8 mm"
              >
                {/* Top-down chassis outline */}
                <rect
                  x="60"
                  y="24"
                  width="240"
                  height="112"
                  rx="10"
                  fill={finishPalette.metalHex}
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                {/* Screen bezel inner hint */}
                <rect
                  x="76"
                  y="34"
                  width="208"
                  height="52"
                  rx="4"
                  fill="currentColor"
                  fillOpacity="0.06"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeDasharray="3 3"
                />
                {/* Touchpad hint */}
                <rect
                  x="136"
                  y="94"
                  width="88"
                  height="32"
                  rx="4"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                />
                {/* Width dimension line */}
                <line
                  x1="60"
                  y1="14"
                  x2="300"
                  y2="14"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                />
                <text
                  x="180"
                  y="10"
                  textAnchor="middle"
                  className="fill-primary font-mono text-[10px]"
                >
                  355.4 mm
                </text>
                {/* Depth dimension line */}
                <line
                  x1="44"
                  y1="24"
                  x2="44"
                  y2="136"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1"
                />
                <text
                  x="38"
                  y="84"
                  textAnchor="middle"
                  transform="rotate(-90 38 84)"
                  className="fill-primary font-mono text-[10px]"
                >
                  252.2 mm
                </text>

                {/* Ultra-thin side profile diagram */}
                <rect
                  x="60"
                  y="162"
                  width="240"
                  height="8"
                  rx="4"
                  fill={finishPalette.metalHex}
                  fillOpacity="0.55"
                  stroke="currentColor"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                {/* Ports indicator dots */}
                <rect x="78" y="164" width="12" height="4" rx="1" fill="hsl(var(--primary))" />
                <rect x="96" y="165" width="7" height="2.5" rx="1" fill="hsl(var(--primary))" />
                <rect x="108" y="165" width="7" height="2.5" rx="1" fill="hsl(var(--primary))" />
                <rect x="268" y="164" width="12" height="4" rx="1" fill="hsl(var(--secondary))" />
                <text
                  x="312"
                  y="170"
                  className="fill-primary font-mono text-[10px]"
                >
                  12.8 mm
                </text>
                <text
                  x="60"
                  y="186"
                  className="fill-muted-foreground font-mono text-[9px]"
                >
                  HDMI · 2× TB4
                </text>
                <text
                  x="300"
                  y="186"
                  textAnchor="end"
                  className="fill-muted-foreground font-mono text-[9px]"
                >
                  USB-A · microSD
                </text>
              </svg>

              <div className="mt-4 pt-4 border-t border-border/70 flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">Hoàn thiện đang chọn</span>
                <span className="text-foreground font-semibold">{finishPalette.label}</span>
              </div>
            </div>
          </div>

          {/* Filterable spec ledger */}
          <div className="lg:col-span-7 reveal">
            <div
              className="flex flex-wrap gap-2 mb-6"
              role="tablist"
              aria-label="Lọc thông số kỹ thuật"
            >
              {specCategories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono tracking-wide border transition-all cursor-pointer ${
                      active
                        ? "bg-primary text-primary-foreground border-primary shadow-glow"
                        : "glass text-muted-foreground hover:text-foreground hover:border-primary/40"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="glass rounded-3xl overflow-hidden shadow-card">
              <dl className="divide-y divide-border/70">
                {filteredSpecs.map((s) => (
                  <div
                    key={s.label}
                    className="grid sm:grid-cols-[11rem_1fr] gap-1 sm:gap-6 px-6 py-5 hover:bg-muted/35 transition-colors"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground self-center">
                      {s.label}
                    </dt>
                    <dd className="font-display text-[15px] md:text-base font-semibold text-foreground">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              * Một số tính năng Copilot+ PC và Galaxy AI yêu cầu cập nhật Windows
              hoặc kết nối tài khoản Samsung.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
