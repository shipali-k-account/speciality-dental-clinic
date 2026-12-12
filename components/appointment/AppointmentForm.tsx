"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CalendarCheck,
  CalendarDays,
  CircleCheck,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { allServices, clinic } from "@/lib/data";
import { timeSlots, todayInIST } from "@/lib/appointment-schema";

type FieldName =
  | "name"
  | "phone"
  | "email"
  | "service"
  | "date"
  | "timeSlot"
  | "message";

type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  timeSlot: "",
  message: "",
};

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = values.name.trim();
  const phone = values.phone.replace(/[\s()-]/g, "").replace(/^\+91/, "");
  const email = values.email.trim();

  if (name.length < 2) errors.name = "Please enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Please enter a valid email address.";
  if (!values.service) errors.service = "Please choose a service.";
  if (!values.date) errors.date = "Please choose a date.";
  else if (values.date < todayInIST())
    errors.date = "Please choose today or a later date.";
  if (!values.timeSlot) errors.timeSlot = "Please choose a time slot.";
  if (values.message.trim().length > 500)
    errors.message = "Please keep it under 500 characters.";

  return errors;
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function buildWhatsAppText(values: FormValues) {
  const lines = [
    "Hello, I'd like to book an appointment.",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];
  if (values.email.trim()) lines.push(`Email: ${values.email.trim()}`);
  lines.push(
    `Service: ${values.service}`,
    `Date: ${formatDate(values.date)}`,
    `Time: ${values.timeSlot}`,
  );
  if (values.message.trim()) lines.push(`Notes: ${values.message.trim()}`);
  return lines.join("\n");
}

function whatsappHref(values: FormValues) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
    buildWhatsAppText(values),
  )}`;
}

const compactField = "field !px-3 !py-2 !text-[0.85rem]";
const compactLabel = "mb-1 block text-xs font-medium text-navy";

export default function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [serverError, setServerError] = useState("");
  const [sending, setSending] = useState(false);
  const [booked, setBooked] = useState<FormValues | null>(null);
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

    setSending(true);
    setServerError("");

    const snapshot: FormValues = { ...values };
    whatsappAnchor.current?.setAttribute("href", whatsappHref(snapshot));
    whatsappAnchor.current?.click();

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: snapshot.name.trim(),
          phone: snapshot.phone,
          email: snapshot.email.trim(),
          service: snapshot.service,
          date: snapshot.date,
          timeSlot: snapshot.timeSlot,
          message: snapshot.message.trim(),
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
        setServerError(
          data.error ??
            "Could not save your appointment. Please send us the details on WhatsApp or call the clinic.",
        );
        return;
      }

      setBooked(snapshot);
    } catch {
      setServerError(
        "Network error. Your request reached WhatsApp, but it was not saved. Please retry.",
      );
    } finally {
      setSending(false);
    }
  };

  if (booked) {
    return (
      <div
        role="status"
        className="self-start rounded-3xl border border-ocean/20 bg-gradient-to-br from-white/85 to-sky-50/70 p-5 sm:p-6"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
          <CircleCheck className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-navy">
          Appointment saved
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, {booked.name.trim().split(" ")[0]}. Your appointment request
          has been saved. WhatsApp should have opened with your details — press
          send there so the clinic sees it right away.
        </p>
        <div className="mt-4 w-full rounded-2xl border border-white/80 bg-white/60 p-4 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-navy">Service:</span>{" "}
            {booked.service}
          </p>
          <p className="mt-1.5">
            <span className="font-semibold text-navy">Date:</span>{" "}
            {formatDate(booked.date)}
          </p>
          <p className="mt-1.5">
            <span className="font-semibold text-navy">Time:</span>{" "}
            {booked.timeSlot}
          </p>
        </div>
        <a
          href={whatsappHref(booked)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-4 w-full !py-2.5"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setBooked(null);
          }}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <>
      <a
        ref={whatsappAnchor}
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />
      <form
        onSubmit={onSubmit}
        noValidate
        className="self-start rounded-3xl border border-white/80 bg-gradient-to-br from-white/85 to-sky-50/60 p-5 shadow-[0_25px_60px_-40px_rgba(6,34,58,0.7)] sm:p-6"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-navy">
              Book an appointment
            </h2>
            <p className="mt-0.5 text-[0.7rem] text-slate-500">
              We&apos;ll confirm your slot during opening hours.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="appt-name" className={compactLabel}>
                Patient name <span aria-hidden="true">*</span>
              </label>
              <input
                id="appt-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "appt-name-error" : undefined}
                className={`${compactField} ${errors.name ? "field-error" : ""}`}
                placeholder="Full name"
              />
              {errors.name ? (
                <p id="appt-name-error" className="mt-1 text-[0.7rem] text-red-700">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="appt-phone" className={compactLabel}>
                Phone number <span aria-hidden="true">*</span>
              </label>
              <input
                id="appt-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "appt-phone-error" : undefined}
                className={`${compactField} ${errors.phone ? "field-error" : ""}`}
                placeholder="10-digit mobile number"
              />
              {errors.phone ? (
                <p id="appt-phone-error" className="mt-1 text-[0.7rem] text-red-700">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="appt-email" className={compactLabel}>
              Email <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="appt-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "appt-email-error" : undefined}
              className={`${compactField} ${errors.email ? "field-error" : ""}`}
              placeholder="you@example.com"
            />
            {errors.email ? (
              <p id="appt-email-error" className="mt-1 text-[0.7rem] text-red-700">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="appt-service" className={compactLabel}>
              Service <span aria-hidden="true">*</span>
            </label>
            <select
              id="appt-service"
              name="service"
              required
              value={values.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "appt-service-error" : undefined}
              className={`${compactField} ${errors.service ? "field-error" : ""}`}
            >
              <option value="">Choose a service</option>
              {allServices.map((service) => (
                <option key={service.name} value={service.name}>
                  {service.name}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p id="appt-service-error" className="mt-1 text-[0.7rem] text-red-700">
                {errors.service}
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="appt-date" className={compactLabel}>
                Preferred date <span aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <CalendarDays
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="appt-date"
                  name="date"
                  type="date"
                  required
                  min={todayInIST()}
                  value={values.date}
                  onChange={(event) => update("date", event.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "appt-date-error" : undefined}
                  className={`${compactField} ${errors.date ? "field-error" : ""}`}
                />
              </div>
              {errors.date ? (
                <p id="appt-date-error" className="mt-1 text-[0.7rem] text-red-700">
                  {errors.date}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="appt-time" className={compactLabel}>
                Time slot <span aria-hidden="true">*</span>
              </label>
              <select
                id="appt-time"
                name="timeSlot"
                required
                value={values.timeSlot}
                onChange={(event) => update("timeSlot", event.target.value)}
                aria-invalid={Boolean(errors.timeSlot)}
                aria-describedby={errors.timeSlot ? "appt-time-error" : undefined}
                className={`${compactField} ${errors.timeSlot ? "field-error" : ""}`}
              >
                <option value="">Choose a slot</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.timeSlot ? (
                <p id="appt-time-error" className="mt-1 text-[0.7rem] text-red-700">
                  {errors.timeSlot}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="appt-message" className={compactLabel}>
              Notes <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="appt-message"
              name="message"
              rows={3}
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "appt-message-error" : undefined}
              className={`${compactField} resize-y ${errors.message ? "field-error" : ""}`}
              placeholder="Symptoms, or anything we should know"
            />
            {errors.message ? (
              <p id="appt-message-error" className="mt-1 text-[0.7rem] text-red-700">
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
          disabled={sending}
          className="btn-primary mt-5 w-full !py-2.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {sending ? "Sending…" : "Send to WhatsApp"}
        </button>
        <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-500">
          One tap saves your request and opens WhatsApp with your details. Press
          send in WhatsApp to reach the clinic. For urgent needs, call the
          clinic directly.
        </p>
      </form>
    </>
  );
}
