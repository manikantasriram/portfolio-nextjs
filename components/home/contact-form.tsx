"use client";

import { type ChangeEvent, type SubmitEvent, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error" | "cooldown";

const FIELDS = ["name", "email", "message"] as const;
type Field = (typeof FIELDS)[number];
type Errors = Partial<Record<Field, string>>;

const COOLDOWN_MS = 30_000;
const TIMEOUT_MS = 15_000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(field: Field, raw: string): string | undefined {
  const value = raw.trim();
  if (field === "name" && value.length < 2) return "Enter your name.";
  if (field === "email" && !EMAIL.test(value)) return "Enter an email address like name@company.com.";
  if (field === "message" && value.length < 10) return "Write at least 10 characters.";
}

async function send(values: Record<Field, string>) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    credentials: "omit",
    redirect: "error",
    referrerPolicy: "no-referrer",
    cache: "no-store",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: site.contactFormKey,
      subject: "Portfolio contact request",
      from_name: "Portfolio contact form",
      ...values,
    }),
  });
  const json = (await res.json()) as { success?: boolean };
  if (!res.ok || json.success !== true) throw new Error("Message not accepted");
}

const input =
  "mt-1.5 block w-full rounded-lg border-2 border-mute bg-ground px-3.5 py-2.5 text-ink transition-colors hover:border-ink aria-invalid:border-bad";

const noop = () => () => {};

export function ContactForm() {
  // The button stays disabled until React can handle the submit.
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const lastSent = useRef(0);

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? "").trim()])) as Record<Field, string>;

    const found: Errors = {};
    for (const f of FIELDS) {
      const message = check(f, values[f]);
      if (message) found[f] = message;
    }
    setErrors(found);
    setStatus("idle");
    const first = FIELDS.find((f) => found[f]);
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    if (data.get("botcheck")) return; // Hidden from people. Only bots tick it.
    if (Date.now() - lastSent.current < COOLDOWN_MS) return setStatus("cooldown");

    setStatus("sending");
    try {
      await send(values);
      lastSent.current = Date.now();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  // Clear an error as soon as it's fixed, never while the field is still being typed for the first time.
  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = e.target.name as Field;
    if (errors[field] && !check(field, e.target.value)) setErrors((all) => ({ ...all, [field]: undefined }));
  }

  const props = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    required: true,
    onChange,
    className: input,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-1.5 text-[0.9375rem] font-[560] text-bad">
        {errors[field]}
      </p>
    );

  return (
    <form method="post" onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" data-form="contact" className="grid gap-5">
      <h3 id="contact-form-title" className="title text-title">
        Send a message
      </h3>
      <div>
        <label htmlFor="contact-name" className="font-[560]">
          Name
        </label>
        <input {...props("name")} type="text" autoComplete="name" maxLength={100} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="contact-email" className="font-[560]">
          Email
        </label>
        <input {...props("email")} type="email" inputMode="email" autoComplete="email" maxLength={200} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="contact-message" className="font-[560]">
          Message
        </label>
        <textarea {...props("message")} rows={5} maxLength={5000} />
        {error("message")}
      </div>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div>
        <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={!ready || status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
      <p role="status" className="min-h-[1.6em]">
        {status === "sent" && <span className="font-[560] text-good">Message sent. I&apos;ll reply by email.</span>}
        {status === "cooldown" && "You just sent a message. Wait 30 seconds before the next one."}
        {status === "error" && (
          <span className="font-[560] text-bad">
            The message didn&apos;t send. Email me at{" "}
            <a className="underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            instead.
          </span>
        )}
        {(status === "idle" || status === "sending") && (
          <span className="text-[0.9375rem] text-mute">Your details go to my inbox through Web3Forms, only so I can reply.</span>
        )}
      </p>
    </form>
  );
}
