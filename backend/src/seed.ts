/**
 * Seed script — creates the first admin user in MongoDB.
 * Run once: npm run seed
 */
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { User } from "./models/User";
import { Settings } from "./models/Settings";

async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set");

  await mongoose.connect(uri);
  console.log("✅ Connected to MongoDB");

  // ── Admin user ────────────────────────────────────────────────────────────
  const existing = await User.findOne({ email: "admin@asaan.agency" });
  if (existing) {
    console.log("ℹ️  Admin user already exists — skipping.");
  } else {
    await User.create({
      name: "Edriss Habibi",
      email: "admin@asaan.agency",
      password: "asaan2026",   // will be hashed automatically by the model
      role: "admin",
    });
    console.log("✅ Admin user created");
    console.log("   email:    admin@asaan.agency");
    console.log("   password: asaan2026  ← change after first login!");
  }

  // ── Default settings ──────────────────────────────────────────────────────
  const settingsCount = await Settings.countDocuments();
  if (settingsCount === 0) {
    await Settings.create({
      siteName: "asaan",
      whatsappNumber: "4915123456789",
      email: "hello@asaan.agency",
      linkedin: "https://www.linkedin.com/company/a-saan/",
      defaultLang: "de",
      primaryColor: "#FFD700",
    });
    console.log("✅ Default settings seeded");
  }

  await mongoose.disconnect();
  console.log("🎉 Seed complete");
}

seed().catch((err) => {
  console.error("❌ Seed error:", err);
  process.exit(1);
});
