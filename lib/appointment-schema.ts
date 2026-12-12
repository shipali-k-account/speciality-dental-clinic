import { z } from "zod";

export const timeSlots = [
  "Morning (10 AM – 1 PM)",
  "Afternoon (1 PM – 4 PM)",
  "Evening (4 PM – 6:30 PM)",
] as const;

export type TimeSlot = (typeof timeSlots)[number];

export function todayInIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const phoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s()-]/g, "").replace(/^\+91/, ""))
  .refine((value) => /^[6-9]\d{9}$/.test(value), {
    message: "Enter a valid 10-digit Indian mobile number.",
  });

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, "Enter the patient's name.").max(80),
  phone: phoneSchema,
  email: z
    .string()
    .trim()
    .max(200)
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Enter a valid email address.",
    )
    .transform((value) => (value ? value.toLowerCase() : undefined))
    .optional(),
  service: z.string().trim().min(1, "Choose a service.").max(120),
  date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date.")
    .refine((value) => value >= todayInIST(), {
      message: "Choose today or a later date.",
    }),
  timeSlot: z
    .string()
    .trim()
    .refine((value) => (timeSlots as readonly string[]).includes(value), {
      message: "Choose a time slot.",
    }),
  message: z
    .string()
    .trim()
    .max(500, "Keep it under 500 characters.")
    .optional()
    .transform((value) => (value ? value : undefined)),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export function fieldErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
