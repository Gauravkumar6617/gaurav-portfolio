// Lazy load nodemailer only if SMTP is configured
async function getNodemailer() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const nm = require("nodemailer");
    return nm;
  } catch (error) {
    console.warn("Nodemailer not installed:", error);
    return null;
  }
}

interface EmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

/**
 * Send email using Resend (recommended for production)
 */
async function sendWithResend(params: EmailParams): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        // Must be an address on a domain verified in Resend; onboarding@resend.dev only delivers to your own Resend account email.
        from: process.env.RESEND_FROM || "Portfolio <onboarding@resend.dev>",
        to: params.to,
        reply_to: params.replyTo,
        subject: params.subject,
        html: params.html,
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("Resend email error:", error);
    return false;
  }
}

/**
 * Send email using Gmail SMTP
 */
async function sendWithGmail(params: EmailParams): Promise<boolean> {
  try {
    const nodemailer = await getNodemailer();
    if (!nodemailer) {
      console.error("Nodemailer is required for Gmail SMTP");
      return false;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
      replyTo: params.replyTo,
    });

    return true;
  } catch (error) {
    console.error("Gmail SMTP error:", error);
    return false;
  }
}

/**
 * Send email using SendGrid
 */
async function sendWithSendGrid(params: EmailParams): Promise<boolean> {
  try {
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: params.to }],
          },
        ],
        from: {
          email: process.env.SMTP_USER || "noreply@example.com",
        },
        ...(params.replyTo && { reply_to: { email: params.replyTo } }),
        subject: params.subject,
        content: [
          {
            type: "text/html",
            value: params.html,
          },
        ],
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("SendGrid error:", error);
    return false;
  }
}

/**
 * Main function to send email - automatically detects which provider to use
 */
export async function sendEmail(params: EmailParams): Promise<boolean> {
  // Check which email service is configured
  if (process.env.RESEND_API_KEY) {
    return sendWithResend(params);
  }

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return sendWithGmail(params);
  }

  if (process.env.SENDGRID_API_KEY) {
    return sendWithSendGrid(params);
  }

  console.warn(
    "No email service configured. Set RESEND_API_KEY, SMTP credentials, or SENDGRID_API_KEY in .env.local",
  );
  return false;
}

/**
 * Generate beautiful HTML email template for portfolio owner (admin)
 */
export function generateAdminEmailHTML(
  name: string,
  email: string,
  budget: string,
  subject: string,
  message: string,
): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; }
          .header { background: linear-gradient(135deg, #ff4d3a 0%, #ff3a22 100%); color: white; padding: 40px 20px; text-align: center; border-radius: 12px 12px 0 0; }
          .header h1 { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
          .header p { font-size: 14px; opacity: 0.9; }
          .content { padding: 40px; background: white; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 14px; font-weight: 700; color: #ff4d3a; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }
          .info-box { background: #f8f8f8; padding: 15px; border-radius: 8px; border-left: 4px solid #ff4d3a; margin-bottom: 15px; }
          .info-label { font-size: 12px; font-weight: 600; color: #999; text-transform: uppercase; letter-spacing: 0.5px; }
          .info-value { font-size: 16px; color: #333; margin-top: 5px; }
          .message-box { background: #fafafa; padding: 20px; border-radius: 8px; border: 1px solid #e0e0e0; }
          .message-box p { font-size: 14px; line-height: 1.8; color: #555; white-space: pre-wrap; word-wrap: break-word; }
          .footer { background: #f8f8f8; padding: 30px 20px; text-align: center; border-radius: 0 0 12px 12px; border-top: 1px solid #e0e0e0; }
          .footer-text { font-size: 12px; color: #999; }
          .action-button { background: linear-gradient(135deg, #ff4d3a 0%, #ff3a22 100%); color: white; padding: 12px 30px; border-radius: 6px; text-decoration: none; display: inline-block; font-weight: 600; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📨 New Contact Form Submission</h1>
            <p>You've received a message from your portfolio</p>
          </div>
          <div class="content">
            <div class="section">
              <div class="section-title">Sender Information</div>
              <div class="info-box">
                <div class="info-label">Name</div>
                <div class="info-value">${escapeHtml(name)}</div>
              </div>
              <div class="info-box">
                <div class="info-label">Email Address</div>
                <div class="info-value"><a href="mailto:${escapeHtml(email)}" style="color: #ff4d3a; text-decoration: none;">${escapeHtml(email)}</a></div>
              </div>
            </div>
            <div class="section">
              <div class="section-title">Budget</div>
              <div class="info-box">
                <div class="info-value">${escapeHtml(budget || "Not given")}</div>
              </div>
            </div>
            <div class="section">
              <div class="section-title">Subject</div>
              <div class="info-box">
                <div class="info-value" style="font-size: 16px; font-weight: 500;">${escapeHtml(subject)}</div>
              </div>
            </div>
            <div class="section">
              <div class="section-title">Message</div>
              <div class="message-box">
                <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
              </div>
            </div>
            <div style="text-align: center;">
              <a href="mailto:${escapeHtml(email)}" class="action-button">Reply to ${escapeHtml(name)}</a>
            </div>
          </div>
          <div class="footer">
            <p class="footer-text">Sent from the contact form on your portfolio</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
