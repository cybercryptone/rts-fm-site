"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { COLLAB_LIMITS, COLLAB_OTHER, COLLAB_TOPICS } from "@/lib/collaborate";

const TOPIC_OPTIONS = [...COLLAB_TOPICS, COLLAB_OTHER];

const inputClass =
  "mt-2 w-full rounded-xl border border-line bg-bg-elevated px-4 py-3 font-sans text-base normal-case tracking-normal text-fg outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/40 sm:text-sm";
const labelClass = "block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

function Form({ initialTopic }: { initialTopic: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/collaborate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) return setStatus({ state: "sent" });
      const data = await res.json().catch(() => null);
      setStatus({
        state: "error",
        message: data?.error ?? "Your message did not go through. Please try again later.",
      });
    } catch {
      setStatus({ state: "error", message: "No connection. Please try again." });
    }
  }

  if (status.state === "sent") {
    return (
      <p role="status" className="rounded-2xl border border-accent/60 bg-bg-elevated p-6 text-sm text-fg sm:text-base">
        Got it, thank you. We will reply to the contact you left.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <label className={labelClass}>
        What is it about
        <select name="topic" required defaultValue={initialTopic} className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {TOPIC_OPTIONS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Your name
        <input name="name" required maxLength={COLLAB_LIMITS.name} autoComplete="name" className={inputClass} />
      </label>

      <label className={labelClass}>
        Email or Telegram handle
        <input name="contact" required maxLength={COLLAB_LIMITS.contact} className={inputClass} />
      </label>

      <label className={labelClass}>
        Your idea, with links
        <textarea name="message" required rows={6} maxLength={COLLAB_LIMITS.message} className={inputClass} />
      </label>

      {/* Honeypot for bots, hidden from people and screen readers. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status.state === "error" && (
        <p role="alert" className="text-sm font-semibold text-fg">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.state === "sending"}
        className="self-start rounded-full border border-accent bg-accent px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:bg-transparent disabled:opacity-60"
      >
        {status.state === "sending" ? "sending…" : "send"}
      </button>

      <p className="text-xs leading-relaxed text-fg-dim">
        We use these details only to read and answer your message. It reaches us through Telegram.
      </p>
    </form>
  );
}

function FormWithTopic() {
  const requested = useSearchParams().get("topic");
  const topic = TOPIC_OPTIONS.some((t) => t.id === requested) ? requested! : "";
  return <Form key={topic} initialTopic={topic} />;
}

export default function CollaborateForm() {
  return (
    <Suspense fallback={<Form initialTopic="" />}>
      <FormWithTopic />
    </Suspense>
  );
}
