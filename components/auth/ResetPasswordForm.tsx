"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CircleCheck, Eye, EyeOff, KeyRound, Lock } from "lucide-react";

export default function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8">
        <h2 className="text-xl font-semibold tracking-tight text-navy">
          Reset link missing
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          This page needs a valid link from your email. Please request a new
          reset link.
        </p>
        <Link
          href="/forgot-password"
          className="btn-primary mt-5 w-full !py-2.5"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { password?: string; confirmPassword?: string } = {};
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
      nextErrors.password = "Include at least one letter and one number.";
    if (confirmPassword !== password)
      nextErrors.confirmPassword = "Passwords do not match.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setServerError(data.error ?? "Could not reset your password.");
        return;
      }

      setDone(true);
      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 2200);
    } catch {
      setServerError("Network error. Please check your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <CircleCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-xl font-semibold tracking-tight text-navy">
          Password updated
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          You can now log in with your new password. Taking you to the login
          page…
        </p>
        <Link href="/login" className="btn-primary mt-5 w-full !py-2.5">
          Go to log in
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
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="text-xl font-semibold tracking-tight text-navy">
          Choose a new password
        </h2>
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="reset-password" className="mb-1 block text-xs font-medium text-navy">
            New password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="reset-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: undefined }));
                setServerError("");
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "reset-password-error" : undefined}
              className={`field !pl-10 !pr-10 ${errors.password ? "field-error" : ""}`}
              placeholder="At least 8 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:text-navy"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {errors.password ? (
            <p id="reset-password-error" className="mt-1 text-[0.7rem] text-red-700">
              {errors.password}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="reset-confirm" className="mb-1 block text-xs font-medium text-navy">
            Confirm new password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="reset-confirm"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setErrors((current) => ({
                  ...current,
                  confirmPassword: undefined,
                }));
                setServerError("");
              }}
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword ? "reset-confirm-error" : undefined
              }
              className={`field !pl-10 ${errors.confirmPassword ? "field-error" : ""}`}
              placeholder="Re-enter password"
            />
          </div>
          {errors.confirmPassword ? (
            <p id="reset-confirm-error" className="mt-1 text-[0.7rem] text-red-700">
              {errors.confirmPassword}
            </p>
          ) : null}
        </div>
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
        {submitting ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
