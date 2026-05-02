import { Router, Response } from "express";
import { Settings } from "../models/Settings";
import { protect, AuthRequest } from "../middleware/auth";
import { ActivityLog } from "../models/ActivityLog";

const router = Router();

// GET /api/settings — public read (frontend needs this)
router.get("/", async (_req, res: Response): Promise<void> => {
  try {
    let settings = await Settings.findOne();
    // Seed defaults on first call
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json(settings);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/settings — admin only
router.put("/", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Updated global settings",
      target: "Settings",
    });
    res.json(settings);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

export default router;
