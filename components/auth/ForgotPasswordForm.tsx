"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CircleCheck, Mail, Send } from "lucide-react";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    setServerError("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setServerError(data.error ?? "Could not send the reset link.");
        return;
      }

      setSent(true);
    } catch {
      setServerError("Network error. Please check your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <CircleCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-semibold tracking-tight text-navy">
          Check your email
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          If an account exists for <strong>{email.trim()}</strong>, we sent a
          link to reset your password. It stays valid for 30 minutes.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Didn&apos;t get it? Check spam, or try again in a minute.
        </p>
        <Link
          href="/login"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to log in
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8"
    >
      <h2 className="text-xl font-semibold tracking-tight text-navy">
        Forgot your password?
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
        Enter the email you registered with and we&apos;ll send you a link to
        choose a new password.
      </p>

      <div className="mt-6">
        <label htmlFor="forgot-email" className="mb-1 block text-xs font-medium text-navy">
          Email
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="forgot-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
              setServerError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "forgot-email-error" : undefined}
            className={`field !pl-10 ${error ? "field-error" : ""}`}
            placeholder="you@example.com"
          />
        </div>
        {error ? (
          <p id="forgot-email-error" className="mt-1 text-[0.7rem] text-red-700">
            {error}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <p
          role="alert"
          className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Sending…" : "Send reset link"}
      </button>

      <Link
        href="/login"
        className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to log in
      </Link>
    </form>
  );
}
