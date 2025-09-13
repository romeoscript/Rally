"use server";
import { Resend } from "resend";
import { generatePasswordResetEmail } from "@/components/email-component";

// Initialize Resend with your API key
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  resetUrl,
  userEmail,
}: {
  to: string;
  subject: string;
  resetUrl: string;
  userEmail: string;
}) {
  // Check for required environment variables
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY environment variable is not set");
  }

  if (!process.env.EMAIL_FROM) {
    throw new Error("EMAIL_FROM environment variable is not set");
  }

  const expiryTime = "1 hour";
  const htmlContent = generatePasswordResetEmail({
    resetUrl,
    userEmail,
    expiryTime,
  });

  // Plain-text fallback for email clients that don't support HTML
  const textContent = `
Password Reset Request

Hello,

We received a request to reset the password for your account associated with ${userEmail}.

To reset your password, click the link below:
${resetUrl}

This link will expire in ${expiryTime} for your security.

Security Notice:
- If you didn't request this password reset, please ignore this email.
- Your password won't change until you click the link above and create a new one.
- For your security, this link can only be used once.
- Never share this email or link with anyone.

If the link above doesn't work, copy and paste this URL into your browser:
${resetUrl}

If you have any questions, please contact our support team.

© ${new Date().getFullYear()} RallyPoint. All rights reserved.
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: to.toLowerCase().trim(),
      subject: subject.trim(),
      text: textContent.trim(),
      html: htmlContent.trim(),
    });

    if (error) {
      console.error("Error sending email:", error);
      return {
        success: false,
        message: error.message || "Failed to send email. Please try again later.",
      };
    }

    return {
      success: true,
      messageId: data?.id,
    };
  } catch (error: any) {
    console.error("Error sending email:", error);
    return {
      success: false,
      message: error.message || "Failed to send email. Please try again later.",
    };
  }
}