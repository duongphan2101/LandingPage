"use client";

import { GithubOutlined, LinkedinOutlined, YoutubeOutlined } from "@ant-design/icons";

const columns = [
  {
    title: "Sản phẩm",
    links: [
      { label: "Trải nghiệm 3D", href: "#top" },
      { label: "Tính năng", href: "#features" },
      { label: "Thông số", href: "#specs" },
      { label: "Video demo", href: "#demo" },
    ],
  },
  {
    title: "xBooks",
    links: [
      { label: "Đánh giá", href: "#testimonials" },
      { label: "Đặt hàng", href: "#contact" },
      { label: "Về chúng tôi", href: "#top" },
      { label: "Liên hệ", href: "#contact" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Câu hỏi thường gặp", href: "#faq" },
      { label: "Chính sách bảo hành", href: "#faq" },
      { label: "Tư vấn cấu hình", href: "#contact" },
    ],
  },
];

const social = [
  {
    title: "YouTube",
    icon: YoutubeOutlined,
    link: "#demo",
    external: false,
  },
  {
    title: "LinkedIn",
    icon: LinkedinOutlined,
    link: "https://www.linkedin.com/in/phan-nguyen-dai-duong-1a2138309",
    external: true,
  },
  {
    title: "GitHub",
    icon: GithubOutlined,
    link: "https://github.com/duongphan2101/LandingPage.git",
    external: true,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-background">
      <div className="container-tight py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display font-bold text-lg tracking-tight mb-4"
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
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Samsung Galaxy Book5 Pro 360 — laptop 2-in-1 màn hình Dynamic
              AMOLED 2X 16&quot; 3K 120Hz, bản lề 360° và đồng bộ liền mạch cùng
              hệ sinh thái Galaxy.
            </p>
            <div className="flex gap-2.5 mt-6">
              {social.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.link}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.title}
                    className="h-9 w-9 rounded-full glass inline-flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-foreground mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} xBooks. Tất cả quyền được bảo lưu.</p>
          <div className="flex gap-6 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a href="#faq" className="hover:text-foreground transition-colors">
              Bảo hành
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Liên hệ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
