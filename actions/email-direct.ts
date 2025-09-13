"use server";

import { Resend } from "resend";

// Initialize Resend - this will throw if API key is missing
const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmailDirect({
  to,
  verificationUrl,
}: {
  to: string;
  verificationUrl: string;
}) {
  console.log("📧 [EMAIL-DIRECT] Sending verification email to:", to);
  
  // Check environment variables
  if (!process.env.RESEND_API_KEY) {
    console.error("❌ RESEND_API_KEY is not set!");
    return { 
      success: false, 
      message: "Email service not configured. Please contact support." 
    };
  }
  
  if (!process.env.EMAIL_FROM) {
    console.error("❌ EMAIL_FROM is not set!");
    return { 
      success: false, 
      message: "Email sender not configured. Please contact support." 
    };
  }

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f7;">
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f4f7; padding: 20px 0;">
    <tr>
      <td align="center">
        <table cellpadding="0" cellspacing="0" border="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Verify Your Email</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 20px;">
                Hello,
              </p>
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 30px;">
                Thank you for signing up with RallyPoint! Please click the button below to verify your email address.
              </p>
              <table cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${verificationUrl}" style="display: inline-block; padding: 14px 30px; background-color: #f8a065; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
                      Verify Email Address
                    </a>
                  </td>
                </tr>
              </table>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 30px 0 0;">
                Or copy and paste this link:
              </p>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 10px 0; word-break: break-all;">
                ${verificationUrl}
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center;">
              <p style="color: #999999; font-size: 12px; margin: 0;">
                © ${new Date().getFullYear()} RallyPoint. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = `
Verify Your Email

Thank you for signing up with RallyPoint!

Please verify your email address by clicking the link below:
${verificationUrl}

If you didn't create an account, you can safely ignore this email.

© ${new Date().getFullYear()} RallyPoint. All rights reserved.
`;

  try {
    console.log("📧 [EMAIL-DIRECT] Calling Resend API...");
    
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: to.toLowerCase().trim(),
      subject: "Verify your email address — RallyPoint",
      html: htmlContent,
      text: textContent,
    });

    if (error) {
      console.error("❌ [EMAIL-DIRECT] Resend API error:", error);
      return { 
        success: false, 
        message: error.message || "Failed to send email" 
      };
    }

    console.log("✅ [EMAIL-DIRECT] Email sent successfully:", data?.id);
    return { 
      success: true, 
      messageId: data?.id 
    };
    
  } catch (error: any) {
    console.error("❌ [EMAIL-DIRECT] Exception:", error);
    return { 
      success: false, 
      message: error.message || "Failed to send email" 
    };
  }
}

export async function sendPasswordResetEmailDirect({
  to,
  resetUrl,
}: {
  to: string;
  resetUrl: string;
}) {
  console.log("📧 [EMAIL-DIRECT] Sending password reset to:", to);
  
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    console.error("❌ Email configuration missing");
    return { 
      success: false, 
      message: "Email service not configured" 
    };
  }

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f7;">
  <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color: #f4f4f7; padding: 20px 0;">
    <tr>
      <td align="center">
        <table cellpadding="0" cellspacing="0" border="0" width="600" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Password Reset Request</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 30px;">
                We received a request to reset your password. Click the button below to create a new password:
              </p>
              <table cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td align="center" style="padding: 20px 0;">
                    <a href="${resetUrl}" style="display: inline-block; padding: 14px 30px; background-color: #f8a065; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
                      Reset Password
                    </a>
                  </td>
                </tr>
              </table>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 30px 0 0;">
                Or copy and paste this link:
              </p>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 10px 0; word-break: break-all;">
                ${resetUrl}
              </p>
              <p style="color: #999999; font-size: 13px; margin-top: 30px;">
                This link expires in 1 hour for security reasons.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center;">
              <p style="color: #999999; font-size: 12px; margin: 0;">
                If you didn't request this, please ignore this email.
              </p>
              <p style="color: #999999; font-size: 12px; margin: 10px 0 0;">
                © ${new Date().getFullYear()} RallyPoint. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = `
Password Reset Request

We received a request to reset your password.

Click the link below to create a new password:
${resetUrl}

This link expires in 1 hour for security reasons.

If you didn't request this, please ignore this email.

© ${new Date().getFullYear()} RallyPoint. All rights reserved.
`;

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: to.toLowerCase().trim(),
      subject: "Reset your password — RallyPoint",
      html: htmlContent,
      text: textContent,
    });

    if (error) {
      console.error("❌ [EMAIL-DIRECT] Password reset error:", error);
      return { 
        success: false, 
        message: error.message 
      };
    }

    console.log("✅ [EMAIL-DIRECT] Password reset sent:", data?.id);
    return { 
      success: true, 
      messageId: data?.id 
    };
    
  } catch (error: any) {
    console.error("❌ [EMAIL-DIRECT] Exception:", error);
    return { 
      success: false, 
      message: error.message 
    };
  }
}
