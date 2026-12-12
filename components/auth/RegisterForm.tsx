"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, Phone, User, UserPlus } from "lucide-react";

type FieldName = "name" | "email" | "phone" | "password" | "confirmPassword";

type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

function validate(values: FormValues, terms: boolean) {
  const errors: Partial<Record<FieldName | "terms", string>> = {};
  const phone = values.phone.replace(/[\s()-]/g, "").replace(/^\+91/, "");

  if (values.name.trim().length < 2)
    errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (values.password.length < 8)
    errors.password = "Use at least 8 characters.";
  else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password))
    errors.password = "Include at least one letter and one number.";
  if (values.confirmPassword !== values.password)
    errors.confirmPassword = "Passwords do not match.";
  if (!terms) errors.terms = "Please accept the terms to continue.";

  return errors;
}

const labelClass = "mb-1 block text-xs font-medium text-navy";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-[0.7rem] text-red-700">
      {message}
    </p>
  );
}

export default function RegisterForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<FieldName | "terms", string>>
  >({});
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setServerError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values, terms);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone,
          password: values.password,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(
            data.fieldErrors as Partial<Record<FieldName | "terms", string>>,
          );
        }
        setServerError(data.error ?? "Could not create your account.");
        return;
      }

      // Full reload so the server-rendered header reflects the new session.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/");
    } catch {
      setServerError("Network error. Please check your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-6 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <UserPlus className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-navy">
            Create your account
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Already a patient? Use the same email when you visit.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <div>
          <label htmlFor="register-name" className={labelClass}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <User
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              className={`field !pl-10 ${errors.name ? "field-error" : ""}`}
              placeholder="Your name"
            />
          </div>
          <FieldError id="register-name-error" message={errors.name} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="register-email" className={labelClass}>
              Email <span aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "register-email-error" : undefined
                }
                className={`field !pl-10 ${errors.email ? "field-error" : ""}`}
                placeholder="you@example.com"
              />
            </div>
            <FieldError id="register-email-error" message={errors.email} />
          </div>

          <div>
            <label htmlFor="register-phone" className={labelClass}>
              Phone number <span aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="register-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "register-phone-error" : undefined
                }
                className={`field !pl-10 ${errors.phone ? "field-error" : ""}`}
                placeholder="10-digit mobile number"
              />
            </div>
            <FieldError id="register-phone-error" message={errors.phone} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="register-password" className={labelClass}>
              Password <span aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={values.password}
                onChange={(event) => update("password", event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "register-password-error" : undefined
                }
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
            <FieldError id="register-password-error" message={errors.password} />
          </div>

          <div>
            <label htmlFor="register-confirm-password" className={labelClass}>
              Confirm password <span aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={values.confirmPassword}
                onChange={(event) =>
                  update("confirmPassword", event.target.value)
                }
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "register-confirm-password-error"
                    : undefined
                }
                className={`field !pl-10 ${errors.confirmPassword ? "field-error" : ""}`}
                placeholder="Re-enter password"
              />
            </div>
            <FieldError
              id="register-confirm-password-error"
              message={errors.confirmPassword}
            />
          </div>
        </div>

        <div>
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
            <input
              type="checkbox"
              checked={terms}
              onChange={(event) => {
                setTerms(event.target.checked);
                setErrors((current) => ({ ...current, terms: undefined }));
              }}
              aria-invalid={Boolean(errors.terms)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-ocean focus:ring-ocean"
            />
            <span>
              I agree to the clinic&apos;s terms of use and privacy policy.
            </span>
          </label>
          <FieldError id="register-terms-error" message={errors.terms} />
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
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Creating account…" : "Create Account"}
      </button>

      <p className="mt-4 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-ocean transition-colors hover:text-navy"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
