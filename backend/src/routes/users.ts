import { Router, Response } from "express";
import { User } from "../models/User";
import { protect, requireAdmin, AuthRequest } from "../middleware/auth";
import { ActivityLog } from "../models/ActivityLog";

const router = Router();

// All user routes require auth
router.use(protect);

// GET /api/users — list all users (admin only)
router.get("/", requireAdmin, async (_req, res: Response): Promise<void> => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/users — create user (admin only)
router.post("/", requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({ message: "name, email, and password are required" });
      return;
    }
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      res.status(400).json({ message: "Email already in use" });
      return;
    }
    const user = await User.create({ name, email, password, role: role || "viewer" });
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Created user ${email}`,
      target: "Users",
    });
    res.status(201).json(user);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// PUT /api/users/:id — update user (admin only)
router.put("/:id", requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Never update password through this route — use a dedicated change-password endpoint
    const { password, ...data } = req.body;
    void password; // acknowledged, intentionally ignored
    const user = await User.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Updated user ${user.email}`,
      target: "Users",
    });
    res.json(user);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// DELETE /api/users/:id — delete user (admin only)
router.delete("/:id", requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Prevent self-delete
    if (req.params.id === req.user!.id) {
      res.status(400).json({ message: "You cannot delete your own account" });
      return;
    }
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    await ActivityLog.create({
      userEmail: req.user!.email,
      action: `Deleted user ${user.email}`,
      target: "Users",
    });
    res.json({ message: "User deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
