"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, MessageSquareText, RotateCcw, Send } from "lucide-react";
import { allServices } from "@/lib/data";

type FieldName = "name" | "phone" | "service" | "message";

type FormValues = Record<FieldName, string>;

const initialValues: FormValues = {
  name: "",
  phone: "",
  service: "",
  message: "",
};

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = values.name.trim();
  const phone = values.phone.replace(/[\s()-]/g, "").replace(/^\+91/, "");

  if (name.length < 2) errors.name = "Please enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (!values.service) errors.service = "Please choose a service.";
  if (values.message.trim().length < 10)
    errors.message = "Please write at least 10 characters.";

  return errors;
}

const compactField = "field !px-3 !py-2 !text-[0.85rem]";
const compactLabel = "mb-1 block text-xs font-medium text-navy";

export default function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-start self-start rounded-3xl border border-ocean/20 bg-gradient-to-br from-white/85 to-sky-50/70 p-5 sm:p-6"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ocean/10 text-ocean">
          <CircleCheck className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-navy">
          Enquiry details checked
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you, {values.name.trim().split(" ")[0]}. Nothing has been sent
          or stored — this preview only checks your details.
        </p>
        <div className="mt-4 w-full rounded-2xl border border-white/80 bg-white/60 p-4 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-navy">Service:</span>{" "}
            {values.service}
          </p>
          <p className="mt-1.5">
            <span className="font-semibold text-navy">Phone:</span>{" "}
            {values.phone}
          </p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Delivery can be connected once the clinic confirms WhatsApp or a
          backend. For urgent needs, call the clinic during opening hours.
        </p>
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
          Start another enquiry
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
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
          <MessageSquareText className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-navy">
            Send an enquiry
          </h2>
          <p className="mt-0.5 text-[0.7rem] text-slate-500">
            Enquiry only — nothing is sent or stored yet.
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
          <label htmlFor="interested-service" className={compactLabel}>
            Service interested in <span aria-hidden="true">*</span>
          </label>
          <select
            id="interested-service"
            name="interested-service"
            required
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "interested-service-error" : undefined}
            className={`${compactField} ${errors.service ? "field-error" : ""}`}
          >
            <option value="">Choose a service</option>
            <option value="General enquiry">General enquiry</option>
            {allServices.map((service) => (
              <option key={service.name} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="interested-service-error" className="mt-1 text-[0.7rem] text-red-700">
              {errors.service}
            </p>
          ) : null}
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

      <button type="submit" className="btn-primary mt-5 w-full !py-2.5">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send Enquiry
      </button>
      <p className="mt-3 text-[0.7rem] leading-relaxed text-slate-500">
        Enquiry form, not appointment booking. Confirmation only — delivery will
        be enabled after the clinic confirms its preferred method.
      </p>
    </form>
  );
}
