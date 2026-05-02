import mongoose, { Document, Schema } from "mongoose";

export interface IActivityLog extends Document {
  userEmail: string;
  action: string;
  target: string;
  meta?: Record<string, unknown>;
  createdAt: Date;
}

const ActivityLogSchema = new Schema<IActivityLog>(
  {
    userEmail: { type: String, required: true },
    action: { type: String, required: true },
    target: { type: String, default: "" },
    meta: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const ActivityLog = mongoose.model<IActivityLog>("ActivityLog", ActivityLogSchema);
