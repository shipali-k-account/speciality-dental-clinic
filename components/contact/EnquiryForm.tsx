"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CircleCheck,
  MessageCircle,
  MessageSquareText,
  RotateCcw,
  Send,
} from "lucide-react";
import { clinic } from "@/lib/data";
import { whatsAppHref } from "@/lib/whatsapp";

type FieldName = "name" | "phone" | "message";

type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  message: "",
};

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = values.name.trim();
  const phone = values.phone.replace(/[\s()-]/g, "").replace(/^\+91/, "");

  if (name.length < 2) errors.name = "Please enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (values.message.trim().length < 10)
    errors.message = "Please write at least 10 characters.";

  return errors;
}

const compactField = "field !px-3 !py-2 !text-[0.85rem]";
const compactLabel = "mb-1 block text-xs font-medium text-navy";

export default function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const whatsappAnchor = useRef<HTMLAnchorElement>(null);

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setServerError("");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setServerError("");

    const snapshot: FormValues = { ...values };
    whatsappAnchor.current?.setAttribute(
      "href",
      whatsAppHref(
        `Hello ${clinic.name}, I'm ${snapshot.name.trim()}. ${snapshot.message.trim()}`,
      ),
    );
    whatsappAnchor.current?.click();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone,
          message: values.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors as Partial<Record<FieldName, string>>);
        }
        setServerError(data.error ?? "Could not send your enquiry.");
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError("Network error. Please check your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const whatsappMessage = `Hello ${clinic.name}, I'm ${values.name.trim()}. ${values.message.trim()}`;

    return (
      <div
        role="status"
        className="flex flex-col items-start self-start rounded-3xl border border-ocean/20 bg-gradient-to-br from-white/85 to-sky-50/70 p-5 sm:p-6"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
          <CircleCheck className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-navy">
          Enquiry received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, {values.name.trim().split(" ")[0]}. Your enquiry has been
          saved and the clinic will call you back during opening hours.
        </p>
        <div className="mt-4 w-full rounded-2xl border border-white/80 bg-white/60 p-4 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-navy">Phone:</span> {values.phone}
          </p>
        </div>
        <a
          href={whatsAppHref(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-4 w-full !py-2.5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Continue on WhatsApp
        </a>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setSubmitted(false);
          }}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="self-start rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-5 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-6"
    >
      <a
        ref={whatsappAnchor}
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <MessageSquareText className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-navy">
            Send an enquiry
          </h2>
          <p className="mt-0.5 text-[0.7rem] text-slate-500">
            We&apos;ll call you back during opening hours.
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="patient-name" className={compactLabel}>
              Patient name <span aria-hidden="true">*</span>
            </label>
            <input
              id="patient-name"
              name="patient-name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "patient-name-error" : undefined}
              className={`${compactField} ${errors.name ? "field-error" : ""}`}
              placeholder="Full name"
            />
            {errors.name ? (
              <p id="patient-name-error" className="mt-1 text-[0.7rem] text-red-700">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="patient-phone" className={compactLabel}>
              Phone number <span aria-hidden="true">*</span>
            </label>
            <input
              id="patient-phone"
              name="patient-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "patient-phone-error" : undefined}
              className={`${compactField} ${errors.phone ? "field-error" : ""}`}
              placeholder="10-digit mobile number"
            />
            {errors.phone ? (
              <p id="patient-phone-error" className="mt-1 text-[0.7rem] text-red-700">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-message" className={compactLabel}>
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="enquiry-message"
            rows={3}
            required
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-error" : undefined}
            className={`${compactField} resize-y ${errors.message ? "field-error" : ""}`}
            placeholder="Tell us how we can help"
          />
          {errors.message ? (
            <p id="enquiry-message-error" className="mt-1 text-[0.7rem] text-red-700">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {serverError ? (
        <p
          role="alert"
          className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary mt-5 w-full !py-2.5 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-500">
        For booking a visit, use the appointment page. For urgent needs, call the
        clinic directly.
      </p>
    </form>
  );
}
