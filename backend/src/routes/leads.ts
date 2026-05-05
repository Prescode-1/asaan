import { Router, Request, Response } from "express";
import { Lead } from "../models/Lead";
import { protect, AuthRequest } from "../middleware/auth";

const router = Router();

// POST /api/leads — public (contact form submission)
router.post("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, company, message, phone } = req.body;
    if (!name || !email) {
      res.status(400).json({ message: "name and email are required" });
      return;
    }
    
    // Save to database
    const lead = await Lead.create({ name, email, company, message, phone, source: "contact_form" });

    // Fetch target email from settings
    const { Settings } = await import("../models/Settings");
    const settings = await Settings.findOne();
    const targetEmail = settings?.email || "kontakt@a-saan.com";

    // Send email directly (Takes ~1 second, completely safe for Vercel)
    const nodemailer = (await import("nodemailer")).default;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.example.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || '"Asaan System" <no-reply@asaan.agency>',
        to: targetEmail,
        subject: `New Lead from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "No Company"}\n\nMessage:\n${message}`,
      });
      console.log(`[EMAIL] Successfully sent notification to ${targetEmail}`);
    } catch (emailErr) {
      console.error("[EMAIL ERROR] Failed to send notification:", emailErr);
      // We still return 201 because the lead was successfully saved in DB
    }

    res.status(201).json({ message: "Thanks! We'll be in touch soon.", id: lead._id });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// GET /api/leads — protected (admin/editor view)
router.get("/", protect, async (req: Request, res: Response): Promise<void> => {
  try {
    const filter: Record<string, unknown> = {};
    if (req.query.status) filter.status = req.query.status;
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [leads, total] = await Promise.all([
      Lead.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Lead.countDocuments(filter),
    ]);
    res.json({ leads, total, page, pages: Math.ceil(total / limit) });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/leads/:id — update status/notes (admin/editor)
router.put("/:id", protect, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }
    res.json(lead);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Server error";
    res.status(400).json({ message });
  }
});

// DELETE /api/leads/:id — admin only
router.delete("/:id", protect, async (_req, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndDelete(_req.params.id);
    if (!lead) {
      res.status(404).json({ message: "Lead not found" });
      return;
    }
    res.json({ message: "Lead deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
