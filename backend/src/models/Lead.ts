import mongoose, { Document, Schema } from "mongoose";

export type LeadStatus = "new" | "contacted" | "qualified" | "closed";

export interface ILead extends Document {
  name: string;
  email: string;
  company: string;
  message: string;
  phone?: string;
  source: string;
  status: LeadStatus;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String, default: "" },
    message: { type: String, default: "" },
    phone: { type: String },
    source: { type: String, default: "contact_form" },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "closed"],
      default: "new",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Lead = mongoose.model<ILead>("Lead", LeadSchema);
