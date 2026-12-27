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
import type { ChassisFinish } from "@/data/content";
import { useTheme } from "@/hooks/useTheme";

export default function Home() {
  const { theme, mounted, toggle } = useTheme();
  const [finish, setFinish] = useState<ChassisFinish>("gray");

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Tactile studio grain overlay */}
      <div className="studio-grain" aria-hidden />

      <Navbar theme={theme} mounted={mounted} onToggleTheme={toggle} />

      <main>
        <ScrollStage
          finish={finish}
          onFinishChange={setFinish}
          isDark={mounted ? theme === "dark" : true}
        />
        <Features />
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
