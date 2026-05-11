import mongoose, { Document, Schema } from "mongoose";

// Mirrors types from frontend src/admin/cms-store.ts exactly

const FieldSchema = new Schema(
  {
    id: { type: String },
    label: { type: String },
    type: { type: String, enum: ["text", "textarea", "image", "video", "url", "color"] },
    value: { type: String, default: "" },
  },
  { _id: false },
);

const ListItemSchema = new Schema(
  {
    id: { type: String },
    fields: { type: Map, of: String },
  },
  { _id: false },
);

const ItemFieldSchema = new Schema(
  {
    id: { type: String },
    label: { type: String },
    type: { type: String, enum: ["text", "textarea", "image", "video", "url", "color"] },
  },
  { _id: false },
);

const SectionSchema = new Schema(
  {
    id: { type: String },
    name: { type: String },
    enabled: { type: Boolean, default: true },
    fields: [FieldSchema],
    list: {
      label: { type: String },
      itemFields: [ItemFieldSchema],
      items: [ListItemSchema],
    },
  },
  { _id: false },
);

export interface IPage extends Document {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  sections: unknown[];
  createdAt: Date;
  updatedAt: Date;
}

const PageSchema = new Schema<IPage>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    sections: [SectionSchema],
  },
  { timestamps: true },
);

export const Page = mongoose.model<IPage>("Page", PageSchema);
