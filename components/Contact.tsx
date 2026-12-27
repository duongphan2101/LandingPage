"use client";

import { useState } from "react";
import { z } from "zod";
import { Loader2, CheckCircle2, AlertCircle, Mail, Send } from "lucide-react";
import { api } from "@/services/api";
import { useEmail } from "@/hooks/useEmail";
import { useReveal } from "@/hooks/useReveal";

type Status = "idle" | "loading" | "success" | "error";

const newsletterSchema = z.object({
  email: z.string().trim().email("Email không hợp lệ").max(255),
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự)").max(100),
  email: z.string().trim().email("Email không hợp lệ").max(255),
  message: z.string().trim().min(10, "Nội dung tối thiểu 10 ký tự").max(1000),
});

const inputClassName =
  "w-full rounded-xl border border-input bg-background/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:opacity-60";

export function Contact() {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background-elevated/60 border-t border-border/60"
    >
      <div className="container-tight">
        <div className="max-w-2xl mb-14 reveal">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-3">
            07 · Đặt mua & Tư vấn
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08]">
            Sẵn sàng nâng cấp{" "}
            <span className="text-gradient">không gian sáng tạo?</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 reveal">
            <NewsletterCard />
          </div>
          <div className="lg:col-span-7 reveal" style={{ transitionDelay: "90ms" }}>
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      await api.subscribeNewsletter({ email: parsed.data.email });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Không gửi được yêu cầu. Vui lòng thử lại sau.");
    }
  };

  return (
    <div className="h-full glass rounded-3xl p-8 md:p-9 shadow-card flex flex-col justify-between">
      <div>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow mb-6">
          <Mail className="h-5 w-5" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
          Nhận tin sản phẩm
        </h3>
        <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed mb-8">
          Cập nhật tính năng AI mới, ưu đãi đặt trước độc quyền và mẹo sử dụng
          S Pen — mỗi tháng một lần.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="newsletter-email"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2"
          >
            Email của bạn
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="ban@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") setStatus("idle");
              if (error) setError(null);
            }}
            aria-invalid={status === "error"}
            aria-describedby={error ? "newsletter-error" : undefined}
            disabled={status === "loading"}
            className={inputClassName}
          />
          {status === "error" && error && (
            <p
              id="newsletter-error"
              role="alert"
              className="mt-2 flex items-center gap-1.5 text-xs text-destructive"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full h-11 rounded-full bg-gradient-primary text-primary-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 hover:opacity-92 transition-opacity disabled:opacity-65 cursor-pointer"
        >
          {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
          Đăng ký nhận tin
        </button>

        {status === "success" && (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-primary pt-1"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Đã đăng ký thành công!
          </p>
        )}
      </form>
    </div>
  );
}

function ContactCard() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof typeof form, string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { sendEmail, loading } = useEmail();

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      setFieldErrors((prev) => ({ ...prev, [k]: undefined }));
      if (status !== "idle") setStatus("idle");
      if (submitError) setSubmitError(null);
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setFieldErrors({});

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof typeof form, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof typeof form;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      return;
    }

    setStatus("loading");
    const ok = await sendEmail(parsed.data.name, parsed.data.email);
    if (ok) {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } else {
      setStatus("error");
      setSubmitError("Không gửi được tin nhắn qua EmailJS. Vui lòng thử lại sau.");
    }
  };

  const isBusy = status === "loading" || loading;

  return (
    <div className="h-full glass rounded-3xl p-8 md:p-9 shadow-card">
      <div className="mb-7">
        <h3 className="font-display text-2xl font-bold tracking-tight mb-2">
          Liên hệ & đặt hàng
        </h3>
        <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
          Có câu hỏi về cấu hình, ưu đãi sinh viên hoặc đặt số lượng lớn? Đội
          ngũ xBooks phản hồi trong 24 giờ.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2"
            >
              Họ và tên
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="Nguyễn Minh Anh"
              value={form.name}
              onChange={update("name")}
              aria-invalid={Boolean(fieldErrors.name)}
              disabled={isBusy}
              className={inputClassName}
            />
            {fieldErrors.name && (
              <p role="alert" className="mt-1.5 text-xs text-destructive">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="ban@example.com"
              value={form.email}
              onChange={update("email")}
              aria-invalid={Boolean(fieldErrors.email)}
              disabled={isBusy}
              className={inputClassName}
            />
            {fieldErrors.email && (
              <p role="alert" className="mt-1.5 text-xs text-destructive">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2"
          >
            Nội dung
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Tôi muốn tư vấn phiên bản SSD 1 TB màu Xám Obsidian..."
            value={form.message}
            onChange={update("message")}
            aria-invalid={Boolean(fieldErrors.message)}
            disabled={isBusy}
            className={`${inputClassName} resize-y min-h-[7rem]`}
          />
          {fieldErrors.message && (
            <p role="alert" className="mt-1.5 text-xs text-destructive">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="w-full sm:w-auto h-11 px-8 rounded-full bg-gradient-primary text-primary-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-elegant hover:opacity-92 transition-opacity disabled:opacity-65 cursor-pointer"
        >
          {isBusy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          Gửi tin nhắn
        </button>

        {status === "success" && (
          <p role="status" className="flex items-center gap-2 text-sm text-primary pt-1">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Đã gửi thành công! Cảm ơn bạn đã liên hệ xBooks.
          </p>
        )}

        {submitError && (
          <p role="alert" className="flex items-center gap-2 text-sm text-destructive pt-1">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {submitError}
          </p>
        )}
      </form>
    </div>
  );
}
