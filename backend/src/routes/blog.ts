import { Router, Request, Response } from "express";
import { Blog } from "../models/Blog";
import { protect, AuthRequest } from "../middleware/auth";
import { ActivityLog } from "../models/ActivityLog";

const router = Router();

// GET /api/blog — list posts (public; filter by ?status=published)
router.get("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.status) filter.status = req.query.status;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Blog.countDocuments(filter),
    ]);
    res.json({ posts, total, page, pages: Math.ceil(total / limit) });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/blog/:slug — single post (public)
router.get("/:slug", async (req: Request, res: Response): Promise<void> => {
  try {
    const post = await Blog.findOne({ slug: req.params.slug });
    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }
    res.json(post);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/blog — create post (admin/editor)
router.post("/", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Blog.create({ ...req.body, author: req.body.author || req.user!.email });
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Created blog post "${post.title}"`,
      target: "Blog",
    });
    res.status(201).json(post);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// PUT /api/blog/:id — update post (admin/editor)
router.put("/:id", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Updated blog post "${post.title}"`,
      target: "Blog",
    });
    res.json(post);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// DELETE /api/blog/:id — delete post (admin only)
router.delete("/:id", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const post = await Blog.findByIdAndDelete(req.params.id);
    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Deleted blog post "${post.title}"`,
      target: "Blog",
    });
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
