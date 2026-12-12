import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const appointmentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    service: { type: String, required: true, trim: true },
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    timeSlot: { type: String, required: true, trim: true },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "confirmed", "completed", "cancelled"],
      default: "new",
    },
  },
  { timestamps: true },
);

export type AppointmentDocument = InferSchemaType<typeof appointmentSchema>;

export const Appointment: Model<AppointmentDocument> =
  (mongoose.models.Appointment as Model<AppointmentDocument>) ??
  mongoose.model<AppointmentDocument>("Appointment", appointmentSchema);
