// @ts-expect-error nodemailer ships no types (we skip @types/nodemailer to avoid another package)
import nodemailer from "nodemailer";

interface EmailParams {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

// SMTP only (GoDaddy mailbox via SMTP_HOST/PORT/USER/PASS). Returns false instead of throwing.
export async function sendEmail(params: EmailParams): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT = "587", SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn("Email not configured: set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS");
    return false;
  }
  try {
    await nodemailer
      .createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT),
        secure: SMTP_PORT === "465",
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      })
      .sendMail({ from: SMTP_USER, ...params });
    return true;
  } catch (error) {
    console.error("SMTP error:", error);
    return false;
  }
}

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
