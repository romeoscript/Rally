interface PasswordResetEmailProps {
  resetUrl: string;
  userEmail: string;
  expiryTime: string;
}

interface VerificationEmailProps {
  verificationUrl: string;
  userEmail?: string;
}

export function generatePasswordResetEmail({ resetUrl, userEmail, expiryTime }: PasswordResetEmailProps): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your Password</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #1a202c;
            background-color: #f7fafc;
            padding: 20px 0;
        }

        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        }

        .header {
            background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%);
            padding: 40px 32px;
            text-align: center;
            color: white;
            position: relative;
            overflow: hidden;
        }

        .header::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            transform: rotate(45deg);
        }

        .logo {
            position: relative;
            z-index: 1;
            width: 60px;
            height: 60px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
        }

        .header h1 {
            position: relative;
            z-index: 1;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .header p {
            position: relative;
            z-index: 1;
            font-size: 16px;
            opacity: 0.9;
            font-weight: 400;
        }

        .content {
            padding: 40px 32px;
        }

        .greeting {
            font-size: 20px;
            font-weight: 600;
            margin-bottom: 20px;
            color: #2d3748;
        }

        .message {
            font-size: 16px;
            color: #4a5568;
            margin-bottom: 28px;
            line-height: 1.7;
        }

        .button-container {
            text-align: center;
            margin: 32px 0;
        }

        .reset-button {
            display: inline-block !important;
            background: linear-gradient(135deg, #f28f4d 0%, #f8a065 100%) !important;
            color: white !important;
            text-decoration: none !important;
            padding: 16px 32px !important;
            border-radius: 10px !important;
            font-weight: 600 !important;
            font-size: 18px !important;
            transition: all 0.3s ease !important;
            box-shadow: 0 4px 15px rgba(242, 143, 77, 0.3) !important;
            border: none !important;
            cursor: pointer !important;
        }

        .reset-button:hover {
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(242, 143, 77, 0.4) !important;
            text-decoration: none !important;
        }

        .expiry-warning {
            background: linear-gradient(135deg, #fef5e7 0%, #fed7aa 100%);
            border-left: 4px solid #f59e0b;
            border-radius: 8px;
            padding: 16px;
            margin: 28px 0;
            text-align: center;
        }

        .expiry-warning p {
            color: #c05621;
            font-size: 14px;
            font-weight: 500;
            margin: 0;
        }

        .security-notice {
            background-color: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 10px;
            padding: 20px;
            margin: 28px 0;
        }

        .security-notice h3 {
            color: #495057;
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 12px;
            display: flex;
            align-items: center;
        }

        .security-notice p {
            color: #6c757d;
            font-size: 14px;
            margin-bottom: 6px;
            padding-left: 0;
        }

        .divider {
            height: 1px;
            background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
            margin: 28px 0;
        }

        .link-fallback {
            background-color: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 8px;
            padding: 20px;
            margin: 28px 0;
        }

        .link-fallback p {
            font-size: 14px;
            color: #6c757d;
            margin-bottom: 12px;
        }

        .link-fallback a {
            color: #f28f4d !important;
            word-break: break-all !important;
            text-decoration: underline !important;
            font-size: 14px;
        }

        .footer {
            background-color: #f8f9fa;
            padding: 28px 32px;
            text-align: center;
            border-top: 1px solid #e9ecef;
        }

        .footer p {
            color: #6c757d;
            font-size: 13px;
            margin-bottom: 8px;
        }

        .footer a {
            color: #f28f4d;
            text-decoration: none;
        }

        .footer a:hover {
            text-decoration: underline;
        }

        /* Email client compatibility fixes */
        .reset-button[x-apple-data-detectors] {
            color: white !important;
            text-decoration: none !important;
        }

        /* Prevent iOS from styling telephone numbers */
        .footer a[href^="tel"], .footer a[href^="sms"] {
            text-decoration: none;
            color: inherit;
            pointer-events: none;
            cursor: default;
        }

        @media (max-width: 600px) {
            .container {
                margin: 10px;
                border-radius: 8px;
            }

            .header {
                padding: 20px 24px;
            }

            .content {
                padding: 32px 24px;
            }

            .footer {
                padding: 24px;
            }

            .header h1 {
                font-size: 24px;
            }

            .greeting {
                font-size: 18px;
            }

            .reset-button {
                display: block !important;
                width: 90% !important;
                max-width: 280px !important;
                margin: 0 auto !important;
                box-sizing: border-box !important;
                padding: 18px 24px !important;
            }

            .message {
                font-size: 15px;
            }
        }

        /* Dark mode support */
        @media (prefers-color-scheme: dark) {
            .container {
                background-color: #1a1a1a !important;
            }
            
            .content {
                background-color: #1a1a1a !important;
                color: #e2e8f0 !important;
            }
            
            .greeting {
                color: #e2e8f0 !important;
            }
            
            .message {
                color: #cbd5e0 !important;
            }
            
            .security-notice {
                background-color: #2d2d2d !important;
                border-color: #4a5568 !important;
            }
            
            .security-notice h3 {
                color: #e2e8f0 !important;
            }
            
            .security-notice p {
                color: #cbd5e0 !important;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">
                🔐
            </div>
            <h1>Password Reset Request</h1>
            <p>Secure Your Account Today</p>
        </div>

        <div class="content">
            <div class="greeting">
                Hello! 👋
            </div>

            <div class="message">
                A password reset request was made for your account associated with <strong>${userEmail}</strong>. 
                Click the button below to create a new password.
            </div>

            <div class="button-container">
                <a href="${resetUrl}" class="reset-button" target="_blank" rel="noopener">
                    🔐 Reset My Password
                </a>
            </div>

            <div class="expiry-warning">
                <p>⏰ This link expires in ${expiryTime} for your security</p>
            </div>

            <div class="security-notice">
                <h3>🛡️ Security Information</h3>
                <p>• Ignore this email if you didn't request a password reset</p>
                <p>• Your password remains unchanged until you create a new one</p>
                <p>• This link is single-use for your protection</p>
                <p>• Do not share this email or link with anyone</p>
            </div>

            <div class="divider"></div>

            <div class="link-fallback">
                <p><strong>If the button doesn't work, copy and paste this link into your browser:</strong></p>
                <a href="${resetUrl}" target="_blank" rel="noopener">${resetUrl}</a>
            </div>
        </div>

        <div class="footer">
            <p>This email was sent to ${userEmail}</p>
            <p>Questions? Reach out to our <a href="mailto:support@rallypointtoken.com">support team</a>.</p>
            <p>© ${new Date().getFullYear()} Rally Point Token. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
  `;
}

export function generateVerificationEmail({ verificationUrl, userEmail }: VerificationEmailProps): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width" />
<title>Verify Your Email</title>
<style>
  /* Basic email-safe styles */
  body { margin: 0; padding: 0; background: #f4f4f7; font-family: Arial, sans-serif; color: #333333; }
  .wrapper { width: 100%; table-layout: fixed; background-color: #f4f4f7; padding: 20px 0; }
  .container { width: 100%; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
  .header { background: #f8a065; color: #ffffff; text-align: center; padding: 24px 16px; font-size: 22px; font-weight: bold; }
  .content { padding: 20px 24px; line-height: 1.6; font-size: 15px; }
  .btn { display: inline-block; padding: 12px 20px; text-decoration: none; border-radius: 6px; background: #f8a065; color: #ffffff; font-size: 16px; }
  .muted { color: #666666; font-size: 13px; }
  .code { word-break: break-all; background-color: #f5f5f5; padding: 10px; border-radius: 4px; }
  .footer { background: #f9f9f9; text-align: center; color: #777777; font-size: 12px; padding: 14px; }
  @media (prefers-color-scheme: dark) {
    body { background: #0f1115; color: #e6e6e6; }
    .container { background: #14171f; }
    .header { background: #f8a065; color: #14171f; }
    .content { color: #e6e6e6; }
    .btn { background: #f8a065; color: #14171f; }
    .footer { background: #0f1115; color: #aaaaaa; }
    .code { background: #1b1f2a; color: #e6e6e6; }
  }
</style>
</head>
<body>
  <table class="wrapper" role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
    <tr>
      <td align="center">
        <table class="container" role="presentation" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td class="header">Verify your email address</td>
          </tr>
          <tr>
            <td class="content">
              <p>Hello${userEmail ? `, ${escapeHtml(userEmail)}` : ""}.</p>
              <p>Thank you for signing up with RallyPoint. To complete your registration, please confirm your email address by clicking the button below.</p>
              <p style="text-align:center; margin: 20px 0 8px;">
                <a href="${escapeAttribute(verificationUrl)}" class="btn" target="_blank" rel="noopener">Verify Email</a>
              </p>
              <p class="muted">If the button does not work, copy and paste this link:</p>
              <p class="code">${escapeHtml(verificationUrl)}</p>
              <p class="muted">If you did not request this, you can safely ignore this email.</p>
            </td>
          </tr>
          <tr>
            <td class="footer">&copy; ${new Date().getFullYear()} RallyPoint. All rights reserved.</td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}

/** Small helpers to avoid HTML injection in email content */
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(input: string): string {
  // Allow URL characters but escape quotes and angle brackets
  return input
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
