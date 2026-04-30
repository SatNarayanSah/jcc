import nodemailer from "nodemailer";
import dotenv from "dotenv";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

dotenv.config();

let transporter: nodemailer.Transporter<SMTPTransport.SentMessageInfo> | null = null;
let verifyPromise: Promise<boolean> | null = null;

const getTransporter = () => {
  if (transporter) return transporter;

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error("SMTP_USER/SMTP_PASS are not set (email sending is not configured)");
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
    auth: { user, pass },
    // Avoid STARTTLS downgrade issues on some hosts; harmless for Gmail on 587.
    requireTLS: process.env.SMTP_REQUIRE_TLS === "true",
  });

  // Verify configuration once (best-effort). This helps surface auth/host problems.
  verifyPromise = transporter
    .verify()
    .then(() => {
      console.log("[Email] SMTP transport verified");
      return true;
    })
    .catch((err) => {
      console.error("[Email] SMTP transport verify failed:", err?.message || err);
      return false;
    });

  return transporter;
};

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const t = getTransporter();
    // Await verification so the first send produces actionable logs.
    await (verifyPromise || Promise.resolve(true));

    const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER;
    const fromName = process.env.SMTP_FROM_NAME || "Nepal CMS";

    const info = await t.sendMail({
      from: `"${fromName}" <${fromAddress}>`,
      to,
      subject,
      html,
    });

    // Nodemailer can succeed while still rejecting recipients. Log details.
    const accepted = (info as any).accepted || [];
    const rejected = (info as any).rejected || [];
    console.log("[Email] sent", { messageId: (info as any).messageId, accepted, rejected });
    if (rejected.length) {
      throw new Error(`Email rejected for: ${rejected.join(", ")}`);
    }
    return info;
  } catch (error: any) {
    // Keep the original error message for debugging.
    console.error("[Email] send failed:", error?.message || error);
    const e = new Error(`Failed to send email: ${error?.message || "unknown error"}`);
    (e as any).cause = error;
    throw e;
  }
};

export const sendVerificationEmail = async (email: string, token: string) => {
  const verificationUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/verify-email?token=${token}`;
  
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Verify Your Email</h2>
      <p>Thank you for registering with Nepal CMS. Please click the button below to verify your email address:</p>
      <a href="${verificationUrl}" style="display: inline-block; background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0;">Verify Email</a>
      <p>If the button doesn't work, you can copy and paste the following link into your browser:</p>
      <p>${verificationUrl}</p>
      <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
      <p style="color: #6b7280; text-align: center; font-size: 14px;">&copy; 2026 Nepal CMS. All rights reserved.</p>
    </div>
  `;

  return sendEmail(email, "Verify Your Email - Nepal CMS", html);
};

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/reset-password?token=${token}`;
  
  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Reset Your Password</h2>
      <p>You requested a password reset for your Nepal CMS account. Please click the button below to set a new password:</p>
      <a href="${resetUrl}" style="display: inline-block; background-color: #4F46E5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 20px 0;">Reset Password</a>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
      <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
      <p style="color: #6b7280; text-align: center; font-size: 14px;">&copy; 2026 Nepal CMS. All rights reserved.</p>
    </div>
  `;

  return sendEmail(email, "Reset Your Password - Nepal CMS", html);
};
