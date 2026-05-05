import mongoose from "mongoose";

let cachedConnection: typeof mongoose | null = null;

export async function connectDB() {
  if (cachedConnection) return cachedConnection;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set in environment variables");

  try {
    cachedConnection = await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
    return cachedConnection;
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
    // Don't exit in serverless
    if (process.env.NODE_ENV !== "production") {
      process.exit(1);
    }
    throw err;
  }
}
