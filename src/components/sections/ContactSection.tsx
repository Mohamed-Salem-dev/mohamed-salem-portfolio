"use client";

import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Download, Mail, MessageCircle, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { profile } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");

  const schema = z.object({
    name: z.string().trim().min(2, t("errors.name")),
    email: z.string().trim().email(t("errors.email")),
    message: z.string().trim().min(10, t("errors.message")),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  function onSubmit(values: FormValues) {
    setStatus("loading");

    try {
      const subject = `Portfolio enquiry — ${values.name}`;
      const body = `${values.message}\n\n—\nName: ${values.name}\nEmail: ${values.email}`;
      const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.setTimeout(() => {
        window.location.href = href;
        setStatus("success");
        reset();
      }, 350);
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3.5 text-sm text-fg placeholder:text-faint transition-colors focus:border-accent focus:outline-none";

  return (
    <section
      id="contact"
      data-section="contact"
      className="scroll-mt-24 bg-surface py-24 sm:py-32"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <p className="editorial-label flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {t("label")}
            </p>
            <h2 className="mt-7 text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.04em] text-fg">
              {t("heading")}
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-[1.85] text-muted">
              {t("intro")}
            </p>

            <div className="mt-12 border-t border-line pt-8">
              <p className="editorial-label">{t("direct")}</p>
              <ul className="mt-6 space-y-5">
                <li>
                  <p className="text-xs text-faint">{t("email")}</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-fg link-underline hover:text-accent sm:text-base"
                  >
                    <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs text-faint">{t("phone")}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={profile.phoneHref}
                      className="text-sm font-medium text-fg link-underline hover:text-accent sm:text-base"
                      dir="ltr"
                    >
                      {profile.phone}
                    </a>
                    <a
                      href={profile.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted link-underline hover:text-accent"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10">
              <p className="editorial-label">{t("social")}</p>
              <SocialLinks className="mt-4" showLabels />
            </div>

            <Button asChild variant="soft" className="mt-10">
              <a href={profile.cv} download>
                <Download className="h-4 w-4" aria-hidden="true" />
                {t("downloadCv")}
              </a>
            </Button>
          </div>

          <div className="rounded-[1.75rem] border border-line bg-bg p-6 sm:p-10">
            <h3 className="text-xl font-medium tracking-[-0.025em] text-fg">
              {t("formTitle")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t("formIntro")}</p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="text-xs font-medium text-fg">
                  {t("name")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder={t("namePlaceholder")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className={cn(fieldClass, errors.name && "border-red-500")}
                  {...register("name")}
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-2 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-medium text-fg">
                  {t("emailField")}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  placeholder={t("emailPlaceholder")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  className={cn(fieldClass, errors.email && "border-red-500")}
                  {...register("email")}
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-2 text-xs text-red-500">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-medium text-fg">
                  {t("message")}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder={t("messagePlaceholder")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={cn(fieldClass, "resize-none", errors.message && "border-red-500")}
                  {...register("message")}
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-2 text-xs text-red-500">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
                {status === "loading" ? t("submitting") : t("submit")}
              </Button>

              {status === "success" ? (
                <div role="status" className="flex gap-3 rounded-xl border border-accent/40 bg-accent-soft p-4 text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-fg">{t("successTitle")}</p>
                    <p className="mt-1 text-muted">{t("successBody")}</p>
                  </div>
                </div>
              ) : null}

              {status === "error" ? (
                <div role="alert" className="flex gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm">
                  <TriangleAlert className="h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-fg">{t("errorTitle")}</p>
                    <p className="mt-1 text-muted">{t("errorBody")}</p>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
