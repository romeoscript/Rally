import { Resend } from "resend";

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

type ResetPayload = {
  type: "reset";
  to: string;
  subject?: string;
  resetUrl: string;
  userEmail: string;
};

type VerifyPayload = {
  type: "verify";
  to: string;
  subject?: string;
  verificationUrl: string;
  userEmail?: string;
};

export async function sendEmail(payload: ResetPayload | VerifyPayload) {
  console.log("📧 Sending email:", { type: payload.type, to: payload.to });
  
  // Validate environment variables
  if (!process.env.RESEND_API_KEY) {
    console.error("❌ RESEND_API_KEY is not set");
    throw new Error("Email service is not configured. Please contact support.");
  }
  
  if (!process.env.EMAIL_FROM) {
    console.error("❌ EMAIL_FROM is not set");
    throw new Error("Email service is not configured. Please contact support.");
  }
  
  try {
  let htmlContent = "";
  let textContent = "";
    let subject = "";

  if (payload.type === "verify") {
    const { to, verificationUrl, userEmail } = payload;
      subject = payload.subject || "Verify your email address — RallyPoint";

      htmlContent = generateVerificationEmailHTML({
      verificationUrl,
        userEmail: userEmail || to,
    });

    textContent = `
Verify Your Email

Hello ${userEmail || to},

Thank you for signing up with RallyPoint. Please verify your email address by clicking the link below:

${verificationUrl}

If you didn't create an account, you can safely ignore this email.

© ${new Date().getFullYear()} RallyPoint. All rights reserved.
`.trim();
    } 
    else if (payload.type === "reset") {
      const { to, resetUrl, userEmail } = payload;
      subject = payload.subject || "Reset your password — RallyPoint";
      
      htmlContent = generatePasswordResetEmailHTML({
        resetUrl,
        userEmail,
      });
      
      textContent = `
Password Reset Request

Hello ${userEmail},

We received a request to reset your password. Click the link below to create a new password:

${resetUrl}

This link will expire in 1 hour for security reasons.

If you didn't request this, please ignore this email.

© ${new Date().getFullYear()} RallyPoint. All rights reserved.
`.trim();
    }

    // Send email via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: payload.to.toLowerCase().trim(),
      subject,
      html: htmlContent,
      text: textContent,
    });

    if (error) {
      console.error("❌ Resend error:", error);
      return { 
        success: false, 
        message: error.message || "Failed to send email" 
      };
    }

    console.log("✅ Email sent successfully:", data?.id);
    return { 
      success: true, 
      messageId: data?.id 
    };
    
  } catch (error: any) {
    console.error("❌ Email service error:", error);
    return { 
      success: false, 
      message: "Failed to send email. Please try again later." 
    };
  }
}

// Email HTML Templates
function generateVerificationEmailHTML({ verificationUrl, userEmail }: { 
  verificationUrl: string; 
  userEmail: string; 
}) {
  return `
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
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Verify Your Email</h1>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 20px;">
                Hello ${userEmail},
              </p>
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 30px;">
                Thank you for signing up with RallyPoint! Please click the button below to verify your email address and activate your account.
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
                Or copy and paste this link into your browser:
              </p>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 10px 0; word-break: break-all;">
                ${verificationUrl}
              </p>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center;">
              <p style="color: #999999; font-size: 12px; margin: 0;">
                If you didn't create an account, you can safely ignore this email.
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
}

function generatePasswordResetEmailHTML({ resetUrl, userEmail }: { 
  resetUrl: string; 
  userEmail: string; 
}) {
  return `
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
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%); padding: 40px 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Password Reset Request</h1>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #333333; font-size: 16px; line-height: 24px; margin: 0 0 20px;">
                Hello ${userEmail},
              </p>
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
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 30px 0 20px;">
                Or copy and paste this link into your browser:
              </p>
              <p style="color: #666666; font-size: 14px; line-height: 20px; margin: 0 0 30px; word-break: break-all;">
                ${resetUrl}
              </p>
              <div style="background-color: #fff3cd; border: 1px solid #ffc107; border-radius: 4px; padding: 15px; margin: 20px 0;">
                <p style="color: #856404; font-size: 14px; margin: 0;">
                  <strong>Security Notice:</strong> This link will expire in 1 hour for your protection.
                </p>
              </div>
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center;">
              <p style="color: #999999; font-size: 12px; margin: 0;">
                If you didn't request a password reset, please ignore this email.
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
}