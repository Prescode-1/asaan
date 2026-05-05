import { defer } from "@defer/client";
import nodemailer from "nodemailer";

interface EmailData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  targetEmail: string;
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.example.com",
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendEmailFunction(data: EmailData) {
  console.log(`[DEFER BACKGROUND JOB] Sending email to: ${data.targetEmail}`);

  await transporter.sendMail({
    from: process.env.SMTP_FROM || '"Asaan System" <no-reply@asaan.agency>',
    to: data.targetEmail,
    subject: `New Lead: ${data.name}`,
    text: `New Lead Details:\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "N/A"}\nCompany: ${data.company || "No Company"}\n\nMessage:\n${data.message}`,
    html: `
      <h3>New Lead from ${data.name}</h3>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone || "N/A"}</p>
      <p><strong>Company:</strong> ${data.company || "No Company"}</p>
      <p><strong>Message:</strong></p>
      <blockquote>${data.message.replace(/\n/g, "<br>")}</blockquote>
    `,
  });

  console.log("[DEFER BACKGROUND JOB] Email sent successfully!");
}

export default defer(sendEmailFunction);
