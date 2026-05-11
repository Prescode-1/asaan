import mongoose, { Document, Schema } from "mongoose";

export interface ISettings extends Document {
  siteName: string;
  whatsappNumber: string;
  email: string;
  linkedin: string;
  instagram: string;
  defaultLang: "de" | "en" | "es" | "fr";
  primaryColor: string;
}

const SettingsSchema = new Schema<ISettings>(
  {
    siteName: { type: String, default: "asaan" },
    whatsappNumber: { type: String, default: "4915123456789" },
    email: { type: String, default: "kontakt@a-saan.com" },
    linkedin: { type: String, default: "https://www.linkedin.com/company/a-saan/" },
    instagram: { type: String, default: "" },
    defaultLang: { type: String, enum: ["de", "en", "es", "fr"], default: "de" },
    primaryColor: { type: String, default: "#FFD700" },
  },
  { timestamps: true },
);

export const Settings = mongoose.model<ISettings>("Settings", SettingsSchema);
