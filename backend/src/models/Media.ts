import mongoose, { Document, Schema } from "mongoose";

export interface IMedia extends Document {
  name: string;
  type: "image" | "video";
  size: number;
  dataUrl: string;
  mimeType: string;
  uploadedBy?: string;
  createdAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["image", "video"], required: true },
    size: { type: Number, required: true },
    dataUrl: { type: String, required: true },
    mimeType: { type: String, default: "" },
    uploadedBy: { type: String },
  },
  { timestamps: true }
);

export const Media = mongoose.model<IMedia>("Media", MediaSchema);
