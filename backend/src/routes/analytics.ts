import { Router, Response } from "express";
import { protect } from "../middleware/auth";
import { Blog } from "../models/Blog";
import { Lead } from "../models/Lead";
import { Media } from "../models/Media";
import { User } from "../models/User";
import { ActivityLog } from "../models/ActivityLog";
import { Page } from "../models/Page";

const router = Router();

// All analytics require auth
router.use(protect);

// GET /api/analytics/overview — dashboard summary cards
router.get("/overview", async (_req, res: Response): Promise<void> => {
  try {
    const [totalLeads, newLeads, totalBlog, publishedBlog, totalMedia, totalUsers, totalPages] =
      await Promise.all([
        Lead.countDocuments(),
        Lead.countDocuments({ status: "new" }),
        Blog.countDocuments(),
        Blog.countDocuments({ status: "published" }),
        Media.countDocuments(),
        User.countDocuments(),
        Page.countDocuments(),
      ]);

    res.json({
      leads: { total: totalLeads, new: newLeads },
      blog: { total: totalBlog, published: publishedBlog },
      media: { total: totalMedia },
      users: { total: totalUsers },
      pages: { total: totalPages },
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/analytics/leads — leads per day (last 30 days)
router.get("/leads", async (_req, res: Response): Promise<void> => {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 30);

    const leads = await Lead.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(leads.map((l) => ({ date: l._id, count: l.count })));
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/analytics/activity — recent activity log
router.get("/activity", async (_req, res: Response): Promise<void> => {
  try {
    const logs = await ActivityLog.find().sort({ createdAt: -1 }).limit(50);
    res.json(logs);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
