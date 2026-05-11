import { Router, Request, Response, NextFunction } from "express";
import nodemailer from "nodemailer";

// Simple secret-based guard (replaces QStash signature middleware)
function requireSecret(req: Request, res: Response, next: NextFunction): void {
  const secret = req.headers["x-job-secret"];
  if (secret !== process.env.JOB_SECRET) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

const router = Router();

// Configure Nodemailer (will use env vars in production)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.example.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// POST /api/jobs/send-email (protected by shared secret)
router.post(
  "/send-email",
  requireSecret,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, company, message, phone, targetEmail } = req.body;

      console.log(`[BACKGROUND JOB] Sending email to: ${targetEmail}`);

      await transporter.sendMail({
        from: process.env.SMTP_FROM || '"Asaan System" <no-reply@asaan.agency>',
        to: targetEmail,
        subject: `New Lead: ${name}`,
        text: `New Lead Details:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nCompany: ${company || "No Company"}\n\nMessage:\n${message}`,
        html: `
          <h3>New Lead from ${name}</h3>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Company:</strong> ${company || "No Company"}</p>
          <p><strong>Message:</strong></p>
          <blockquote>${message.replace(/\n/g, "<br>")}</blockquote>
        `,
      });

      console.log("[BACKGROUND JOB] Email sent successfully!");
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("[BACKGROUND JOB] Email error:", error);
      // Return 500 so QStash knows to retry the job later if it fails!
      res.status(500).json({ error: "Failed to send email" });
    }
  }
);

export default router;
