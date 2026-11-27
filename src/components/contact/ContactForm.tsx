"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  useForm,
  type FieldError,
  type UseFormRegisterReturn,
} from "react-hook-form";
import {
  contactLimits,
  contactSchema,
  type ContactInput,
} from "@/lib/contact-schema";

type Status = "idle" | "success" | "error" | "limited" | "unavailable";

interface ContactFormProps {
  /** Whether the server has Resend configured. */
  enabled: boolean;
  linkedinUrl: string;
}

const inputClass =
  "block w-full rounded-md border border-line-control bg-bg-deep px-3.5 light:bg-surface py-2.5 text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-2 focus:outline-offset-0 focus:outline-focus aria-[invalid=true]:border-error";

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: FieldError;
  hint?: string;
  children: (props: {
    id: string;
    describedBy?: string;
    invalid: boolean;
  }) => ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
        {label}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint ? (
        <p id={hintId} className="mt-1.5 text-xs text-fg-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          className="mt-1.5 flex items-center gap-1.5 text-sm text-error"
        >
          <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

function input(
  register: UseFormRegisterReturn,
  props: { id: string; describedBy?: string; invalid: boolean },
) {
  return {
    ...register,
    id: props.id,
    "aria-describedby": props.describedBy,
    "aria-invalid": props.invalid,
    className: inputClass,
  };
}

/**
 * Validates on the client with the same Zod schema the server uses. It
 * never pretends to send: without a configured backend it says so and
 * points to LinkedIn.
 */
export function ContactForm({ enabled, linkedinUrl }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  useEffect(() => {
    if (status !== "idle") statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: ContactInput) {
    if (!enabled) {
      setStatus("unavailable");
      return;
    }
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      // The server says it isn't configured: show the honest fallback.
      if (response.status === 503) {
        setStatus("unavailable");
        return;
      }
      if (response.status === 429) {
        setStatus("limited");
        return;
      }
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name}>
          {(p) => (
            <input
              type="text"
              autoComplete="name"
              {...input(register("name"), p)}
            />
          )}
        </Field>
        <Field label="Email" error={errors.email}>
          {(p) => (
            <input
              type="email"
              autoComplete="email"
              {...input(register("email"), p)}
            />
          )}
        </Field>
      </div>
      <Field label="Subject" error={errors.subject}>
        {(p) => (
          <input
            type="text"
            maxLength={contactLimits.subject.max}
            {...input(register("subject"), p)}
          />
        )}
      </Field>
      <Field
        label="Message"
        error={errors.message}
        hint={`Up to ${contactLimits.message.max.toLocaleString("en-GB")} characters.`}
      >
        {(p) => (
          <textarea
            rows={6}
            maxLength={contactLimits.message.max}
            {...input(register("message"), p)}
            className={`${inputClass} resize-y`}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 items-center gap-2 rounded-md bg-button px-6 font-medium text-on-button transition-colors hover:bg-button-hover disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-4" />
          )}
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
        {!enabled ? (
          <p className="max-w-sm text-sm text-fg-muted">
            The form isn&apos;t connected yet, so messages can&apos;t be sent
            from this site.
          </p>
        ) : null}
      </div>

      <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
        {status === "success" ? (
          <p className="flex items-start gap-2 rounded-md border border-success/40 bg-success/10 p-4 text-sm text-fg">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-success"
            />
            Thanks, your message has been sent. I&apos;ll get back to you soon.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="flex items-start gap-2 rounded-md border border-error/40 bg-error/10 p-4 text-sm text-fg">
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-error"
            />
            <span>
              Sorry, your message couldn&apos;t be sent. Please try again, or{" "}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-text underline underline-offset-4"
              >
                message me on LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </span>
          </p>
        ) : null}
        {status === "limited" ? (
          <p className="flex items-start gap-2 rounded-md border border-line-strong bg-surface-raised p-4 text-sm text-fg">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent-text"
            />
            You&apos;ve sent several messages in a short time, so this one
            wasn&apos;t sent. Please try again in a few minutes.
          </p>
        ) : null}
        {status === "unavailable" ? (
          <p className="flex items-start gap-2 rounded-md border border-line-strong bg-surface-raised p-4 text-sm text-fg">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-accent-text"
            />
            <span>
              Your message wasn&apos;t sent: this form isn&apos;t connected yet.
              The best way to reach me is{" "}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-text underline underline-offset-4"
              >
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
