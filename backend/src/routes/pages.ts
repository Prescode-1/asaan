import { Router, Response } from "express";
import { Page } from "../models/Page";
import { protect, AuthRequest } from "../middleware/auth";
import { ActivityLog } from "../models/ActivityLog";

const router = Router();

// GET /api/pages — list all pages (public, for frontend rendering)
router.get("/", async (_req, res: Response): Promise<void> => {
  try {
    const pages = await Page.find().sort({ slug: 1 });
    res.json(pages);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/pages/:slug — get single page by slug
router.get("/:slug(*)", async (req, res: Response): Promise<void> => {
  try {
    const slug = "/" + req.params.slug;
    const page = await Page.findOne({ slug });
    if (!page) {
      res.status(404).json({ message: "Page not found" });
      return;
    }
    res.json(page);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/pages — create new page (admin only)
router.post("/", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = await Page.create(req.body);
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Created page",
      target: page.slug,
    });
    res.status(201).json(page);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// PUT /api/pages/:slug — update page (admin/editor)
router.put("/:slug(*)", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slug = "/" + req.params.slug;
    const page = await Page.findOneAndUpdate({ slug }, req.body, {
      new: true,
      runValidators: true,
    });
    if (!page) {
      res.status(404).json({ message: "Page not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Updated page",
      target: slug,
    });
    res.json(page);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// DELETE /api/pages/:slug — delete page (admin only)
router.delete("/:slug(*)", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const slug = "/" + req.params.slug;
    const page = await Page.findOneAndDelete({ slug });
    if (!page) {
      res.status(404).json({ message: "Page not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: "Deleted page",
      target: slug,
    });
    res.json({ message: "Page deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
