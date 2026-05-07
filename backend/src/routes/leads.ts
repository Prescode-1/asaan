import { Router, Request, Response } from "express";
import { Lead } from "../models/Lead";
import { protect, AuthRequest } from "../middleware/auth";
import { Resend } from "resend";
import { Settings } from "../models/Settings";

const router = Router();

// POST /api/leads — public (contact form submission)
router.post("/", async (req: Request, res: Response): Promise<void> => {
  console.log("[LEAD] Testing Resend with Smart Filter:", req.body.email);
  try {
    const { name, email, company, message, phone } = req.body;
    if (!name || !email) {
      res.status(400).json({ message: "name and email are required" });
      return;
    }
    
    // 1. Save to database
    const lead = await Lead.create({ name, email, company, message, phone, source: "contact_form" });

    // 2. Fetch target email
    const settings = await Settings.findOne();
    const targetEmail = settings?.email || "kontakt@a-saan.com";

    // 3. Send email using Resend
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: 'Asaan System <notifications@a-saan.com>',
        to: targetEmail,
        reply_to: email,
        subject: `New Lead from ${name}`,
        html: `
          <h3>New Lead Received</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Company:</strong> ${company || "No Company"}</p>
          <hr/>
          <p><strong>Message:</strong></p>
          <p>${message ? message.replace(/\n/g, '<br/>') : 'No message provided'}</p>
        `,
      });
      console.log(`[RESEND SUCCESS] Sent notification to ${targetEmail} (Reply-to: ${email})`);
    } else {
      console.warn("[RESEND SKIP] No API key found in environment variables.");
    }

    res.status(201).json({ message: "Thanks! We'll be in touch soon.", id: lead._id });
  } catch (err: any) {
    console.error("[LEAD ERROR]", err);
    res.status(500).json({ message: "Internal Error", error: err?.message });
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
