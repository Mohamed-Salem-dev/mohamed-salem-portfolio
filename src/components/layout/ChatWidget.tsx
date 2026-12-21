"use client";

import { useLocale, useTranslations } from "next-intl";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Message = { role: "user" | "assistant"; content: string };

const QUICK_PROMPTS: Record<"en" | "ar", string[]> = {
  en: ["What projects have you built?", "What is your tech stack?", "How can I contact you?"],
  ar: ["ما المشاريع التي بنيتها؟", "ما التقنيات التي تستخدمها؟", "كيف أتواصل معك؟"],
};

export function ChatWidget() {
  const t = useTranslations("chat");
  const locale = useLocale() === "ar" ? "ar" : "en";
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const next: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, locale }),
      });

      if (!response.ok) throw new Error("Request failed");

      const data = (await response.json()) as { reply?: string };
      setMessages([
        ...next,
        {
          role: "assistant",
          content: data.reply || t("error"),
        },
      ]);
    } catch {
      setError(t("error"));
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div
      className={cn(
        "fixed inset-x-4 bottom-4 z-[60] flex flex-col gap-3 sm:inset-x-auto sm:bottom-6",
        isAr ? "items-start sm:left-6 sm:right-auto" : "items-end sm:right-6",
      )}
    >
      {open ? (
        <div className="flex h-[min(70vh,34rem)] w-full max-w-[24rem] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface text-fg shadow-[0_24px_80px_-24px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-bg px-5 py-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{t("title")}</p>
                <p className="truncate text-[11px] text-muted">{t("subtitle")}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("close")}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-5"
            aria-live="polite"
          >
            <div className="max-w-[86%] rounded-2xl bg-bg px-4 py-3 text-sm leading-relaxed">
              {t("greeting")}
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  message.role === "user"
                    ? "ms-auto bg-accent text-accent-contrast"
                    : "bg-bg text-fg",
                )}
              >
                {message.content}
              </div>
            ))}

            {loading ? (
              <div className="w-fit rounded-2xl bg-bg px-4 py-3 text-sm text-muted">
                {t("typing")}
              </div>
            ) : null}

            {error ? (
              <p role="alert" className="text-xs text-red-500">
                {error}
              </p>
            ) : null}
          </div>

          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {QUICK_PROMPTS[locale].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void send(prompt)}
                  className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {prompt}
                </button>
              ))}
            </div>
          ) : null}

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("placeholder")}
              aria-label={t("placeholder")}
              className="min-w-0 flex-1 rounded-full border border-line bg-bg px-4 py-2.5 text-sm text-fg placeholder:text-faint focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t("send")}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast transition-opacity disabled:opacity-50"
            >
              <Send className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? t("close") : t("open")}
        className="inline-flex h-14 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-contrast shadow-[0_16px_50px_-18px_rgba(0,0,0,0.65)] transition-transform hover:scale-[1.02]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        {t("button")}
      </button>
    </div>
  );
}
