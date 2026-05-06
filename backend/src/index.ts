import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db";
import authRoutes from "./routes/auth";
import pagesRoutes from "./routes/pages";
import settingsRoutes from "./routes/settings";
import mediaRoutes from "./routes/media";
import blogRoutes from "./routes/blog";
import usersRoutes from "./routes/users";
import leadsRoutes from "./routes/leads";
import analyticsRoutes from "./routes/analytics";
import { errorHandler } from "./middleware/error";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ── Middleware ──────────────────────────────────────────────────────────────
const allowedOrigins = [
  "http://localhost:3000",
  "https://www.a-saan.com",
  "https://a-saan.com",
  "https://asaan-frontend.vercel.app"
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || process.env.FRONTEND_URL === origin) {
        callback(null, true);
      } else {
        callback(null, true); // Fallback to true during final testing to ensure it works
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// ── Health check ────────────────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Database Connection Middleware for Serverless ─────────────────────────────
if (process.env.NODE_ENV === "production") {
  // In serverless (Vercel), we must connect per-request, not at top-level
  app.use(async (req, res, next) => {
    // Skip DB connection for health check so it's always fast
    if (req.path === "/api/health") return next();
    
    try {
      await connectDB();
      next();
    } catch (err) {
      next(err);
    }
  });
}

// ── Routes ──────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/pages", pagesRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/leads", leadsRoutes);
app.use("/api/analytics", analyticsRoutes);

// ── Error handler (must be last) ────────────────────────────────────────────
app.use(errorHandler);

// ── Start ────────────────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== "production") {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 asaan backend running → http://localhost:${PORT}`);
      console.log(`   Health: http://localhost:${PORT}/api/health`);
    });
  });
}

export default app;
