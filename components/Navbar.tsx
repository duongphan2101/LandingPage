"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

const links = [
  { href: "#features", label: "Tính năng" },
  { href: "#specs", label: "Thông số" },
  { href: "#demo", label: "Demo" },
  { href: "#testimonials", label: "Đánh giá" },
  { href: "#faq", label: "FAQ" },
];

interface NavbarProps {
  theme: "light" | "dark";
  mounted: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ theme, mounted, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, y / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Hairline global reading progress indicator */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-primary origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollRatio})` }}
          aria-hidden
        />
      </div>

      <div className={`container-tight transition-all duration-300 ${scrolled ? "pt-2.5" : "pt-4"}`}>
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 md:px-5 h-14 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-card" : "bg-transparent"
          }`}
          aria-label="Điều hướng chính"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display font-bold text-lg tracking-tight shrink-0 whitespace-nowrap"
          >
            <span
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground text-xs font-mono font-bold shadow-glow"
              aria-hidden
            >
              xB
            </span>
            <span>
              x<span className="text-gradient">Books</span>
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                mounted
                  ? theme === "dark"
                    ? "Chuyển sang chế độ sáng"
                    : "Chuyển sang chế độ tối"
                  : "Đổi giao diện"
              }
              className="h-9 w-9 rounded-full inline-flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            >
              {!mounted ? (
                <span className="h-4 w-4" aria-hidden />
              ) : theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center h-9 px-4 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap"
            >
              Đặt mua
            </a>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="lg:hidden h-9 w-9 rounded-full inline-flex items-center justify-center text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav"
            className="lg:hidden mt-2 glass-strong rounded-2xl p-3 shadow-card"
          >
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-medium hover:bg-muted/80 transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 mt-1 border-t border-border">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block text-center py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold"
                >
                  Đặt mua ngay
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
