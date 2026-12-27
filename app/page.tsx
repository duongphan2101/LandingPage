"use client";

import { useState } from "react";
import { Contact } from "@/components/Contact";
import { DemoVideo } from "@/components/DemoVideo";
import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollStage } from "@/components/ScrollStage";
import { Specs } from "@/components/Specs";
import { Testimonials } from "@/components/Testimonials";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
import type { ChassisFinish } from "@/data/content";
import { useTheme } from "@/hooks/useTheme";

export default function Home() {
  const { theme, mounted, toggle } = useTheme();
  const [finish, setFinish] = useState<ChassisFinish>("gray");
  const isDark = mounted ? theme === "dark" : true;

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Tactile studio grain overlay */}
      <div className="studio-grain" aria-hidden />

      <Navbar theme={theme} mounted={mounted} onToggleTheme={toggle} />

      <main>
        <ScrollStage
          finish={finish}
          onFinishChange={setFinish}
          isDark={isDark}
        />
        <Features />

        <ScrollGradientReveal
          label="Chuyển cảnh ánh sáng màn hình Dynamic AMOLED 2X"
          beforeColor={isDark ? "#06080d" : "#f5f7fa"}
          gradient={
            isDark
              ? ["#0b1e33", "#0ea5c6", "#5c57f2", "#1e1b4b"]
              : ["#dff2fa", "#38bdf8", "#7c68f8", "#c7d2fe"]
          }
          afterColor={isDark ? "#0a0e16" : "#eef2f8"}
          scrollLength={2.2}
          waveHeight={0.62}
          waveWidth={0.28}
          wavePosition={0.5}
          softness={0.4}
          grain={4}
          smoothness={0.14}
          beforeText="Cuộn để chạm vào"
          beforeText2="ánh sáng 3K 120Hz"
          beforeTextColor={isDark ? "#f1f5f9" : "#0f172a"}
          beforeTextColor2={
            isDark ? "rgba(241, 245, 249, 0.48)" : "rgba(15, 23, 42, 0.46)"
          }
          afterText="Dynamic AMOLED 2X"
          afterText2="16 inch · Chống phản chiếu"
          afterTextColor={isDark ? "#f8fafc" : "#0f172a"}
          afterTextColor2={
            isDark ? "rgba(108, 229, 255, 0.78)" : "rgba(14, 116, 144, 0.85)"
          }
          fontSize={58}
          tabletFontSize={46}
          phoneFontSize={30}
          fontWeight={700}
          fontFamily="var(--font-display)"
          letterSpacing="-0.04em"
          lineHeight={1.08}
        />

        <Specs finish={finish} onFinishChange={setFinish} />
        <DemoVideo />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
