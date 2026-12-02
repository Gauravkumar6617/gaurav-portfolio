import { NextRequest, NextResponse } from "next/server";
import { sendEmail, generateAdminEmailHTML } from "@/lib/email";

// ponytail: in-memory limit is per serverless instance; use Upstash/Vercel KV if spam becomes a problem.
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = (parseInt(process.env.RATE_LIMIT_WINDOW || "60") || 60) * 1000;
const MAX_REQUESTS_PER_WINDOW = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "5") || 5;
const BUDGETS = ["Under $500", "$500–$2,000", "$2,000+", "Not sure yet"];

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);
  if (!existing || now > existing.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return { allowed: true };
  }
  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, retryAfter: Math.ceil((existing.resetTime - now) / 1000) };
  }
  existing.count++;
  return { allowed: true };
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter ?? 60) } },
    );
  }

  const body = await request.json().catch(() => null);
  const name = str(body?.name, 100);
  const email = str(body?.email, 100);
  const subject = str(body?.subject, 200);
  const message = str(body?.message, 5000);
  const budget = BUDGETS.includes(body?.budget) ? (body.budget as string) : "";

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "All fields except budget are required" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }

  const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const sent =
    !!recipient &&
    (await sendEmail({
      to: recipient,
      replyTo: email,
      subject: `New enquiry: ${subject}`,
      html: generateAdminEmailHTML(name, email, budget, subject, message),
    }));

  if (!sent) {
    console.error("Contact form: email not delivered", { recipientConfigured: !!recipient });
    return NextResponse.json(
      { error: "Couldn't send your message right now. Please email me directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
