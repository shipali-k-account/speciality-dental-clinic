import "server-only";
import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const enquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    service: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true },
);

export type EnquiryDocument = InferSchemaType<typeof enquirySchema>;

export const Enquiry: Model<EnquiryDocument> =
  (mongoose.models.Enquiry as Model<EnquiryDocument>) ??
  mongoose.model<EnquiryDocument>("Enquiry", enquirySchema);
