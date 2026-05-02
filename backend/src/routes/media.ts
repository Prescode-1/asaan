import { Router, Response } from "express";
import { Media } from "../models/Media";
import { protect, AuthRequest } from "../middleware/auth";
import { ActivityLog } from "../models/ActivityLog";

const router = Router();

// GET /api/media — list all media items (protected)
router.get("/", protect, async (_req, res: Response): Promise<void> => {
  try {
    const items = await Media.find().sort({ createdAt: -1 });
    res.json(items);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/media — upload a media item (base64 dataUrl)
router.post("/", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, type, size, dataUrl, mimeType } = req.body;
    if (!name || !type || !dataUrl) {
      res.status(400).json({ message: "name, type, and dataUrl are required" });
      return;
    }
    const item = await Media.create({
      name,
      type,
      size: size || 0,
      dataUrl,
      mimeType: mimeType || "",
      uploadedBy: req.user!.email,
    });
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Uploaded media",
      target: name,
    });
    res.status(201).json(item);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// DELETE /api/media/:id
router.delete("/:id", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const item = await Media.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ message: "Media not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Deleted media",
      target: item.name,
    });
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
