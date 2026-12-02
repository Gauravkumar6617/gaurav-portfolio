// Projects, strongest first (wrklyst leads: it is live, in production and built solo). Fields still containing "[[TODO" are hidden on the site.
// `draft: true` keeps a project off the site entirely.
import { filled } from "./site";

export type Project = {
  slug: string;
  title: string;
  event?: string;
  summary: string; // one sentence, outcome first; used on cards, meta description and llms.txt
  updated: string; // ISO date, shown as "Last updated" and used in sitemap + schema
  problem: string;
  built: string[];
  result: string;
  tech: string[];
  image?: { src: string; alt: string };
  github?: string;
  demo?: string;
  video?: string;
  draft?: boolean;
};

const all: Project[] = [
  {
    slug: "wrklyst",
    updated: "2026-12-02",
    title: "wrklyst.com",
    event: "Live product · built and run solo",
    summary:
      "Live tools platform with 110+ free PDF, image, writing and developer tools, built and run solo; most tools run entirely in the browser.",
    problem:
      "People need quick PDF, image and text tools without sign-ups, watermarks, paywalls or uploading private files to someone else's server.",
    built: [
      "110+ tools across PDF, image, writing, developer, security and sharing categories. Most run fully in the browser in JavaScript, with no upload.",
      "Server-side processing only where a tool needs it (split PDF, PDF/A, PDF to HTML); the uploaded file is deleted as soon as it is processed.",
      "File transfer, optional accounts with self-serve data export and deletion, and a blog.",
      "Designed, built and operated end to end on my own.",
    ],
    result: "Live in production at wrklyst.com with 110+ tools and 49 blog articles.", // [[TODO: add monthly users once you want to share them]]
    tech: ["Next.js", "JavaScript", "Vercel"], // [[TODO: add the server-side PDF stack]]
    image: {
      src: "/projects/wrklyst.png",
      alt: "Wrklyst home page: 'Free PDF, image and text tools that work in your browser', with a tool search box and the most-used tools list",
    },
    demo: "https://wrklyst.com",
  },
  {
    slug: "hookforge",
    updated: "2026-12-02",
    title: "Hookforge",
    event: "Open source · webhook infrastructure",
    summary:
      "Webhook delivery engine: signed, retried and never lost. 60/60 events delivered after every worker was killed mid-send.",
    problem:
      "Webhook receivers go down, servers crash mid-send and retries create duplicates. Most apps lose events or deliver them twice without noticing.",
    built: [
      "Idempotent ingestion with INSERT … ON CONFLICT: 20 concurrent retries with one Idempotency-Key store exactly one event.",
      "HMAC-SHA256 signed delivery, exponential backoff with jitter, a dead-letter queue and one-click replay.",
      "PostgreSQL as the job queue (FOR UPDATE SKIP LOCKED) with leases, so crashed workers never lose or double-claim a job.",
      "Per-endpoint filters, body templates, rate limits, a circuit breaker and zero-downtime secret rotation.",
      "Inbound webhooks from Stripe, GitHub and 2C2P, verified and deduped before delivery.",
      "A live sketch-style dashboard and an AI delivery debugger (Claude, read-only tools) that answers \"why is this endpoint failing?\" from real data.",
    ],
    result:
      "Measured locally: 60 events behind a slow receiver, all workers killed after 1s and restarted. 60/60 delivered, 0 lost.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "Claude API"],
    image: undefined, // [[TODO: dashboard screenshot { src, alt }]]
    github: "https://github.com/Gauravkumar6617/Hook_carrier",
    demo: "[[TODO: Hookforge demo URL]]",
  },
  {
    slug: "n8n-ai-lead-capture",
    updated: "2026-12-02",
    title: "n8n AI lead-capture automation",
    draft: true, // [[TODO: set to false only once built]]
    summary: "[[TODO: description]]",
    problem: "[[TODO: problem]]",
    built: ["[[TODO: what I built]]"],
    result: "[[TODO: result]]",
    tech: ["n8n"],
    image: undefined, // [[TODO: screenshot of the workflow]]
    video: "[[TODO: demo video link]]",
  },
  {
    slug: "magebroker",
    updated: "2026-12-02",
    title: "MageBroker",
    event: "IBM Bob 2.0 Hackathon",
    summary:
      "Python CLI and AI agent that cut a sample store's upgrade findings from 6 to 1 and raised its health score from 10 to 80.",
    problem:
      "Upgrading a Magento 2 store breaks on dependency problems: version conflicts, missing packages, platform blockers, circular or missing module load order, and duplicate DI preferences.",
    built: [
      "Python CLI that scans the store's dependencies and reports every upgrade blocker in one pass.",
      "A custom IBM Bob agent mode runs three parallel subagents, writes an ordered fix plan, applies only the safe fixes and re-scans to prove them.",
      "Risky changes are left to a human, with the exact composer command to run.",
    ],
    result:
      "On the sample store: findings cut from 6 to 1 and health score raised from 10 to 80. 37 automated tests; exits with code 1 on critical findings so it can gate CI.",
    tech: ["Python", "Typer", "networkx", "pytest", "IBM Bob", "AI agents"],
    image: {
      src: "https://res.cloudinary.com/dkzxqnz5m/image/upload/v1790527151/magebroker-cover_qam9h7.png",
      alt: "MageBroker cover: 'Magento 2 upgrades without the dependency hell', with a Scan → Bob fixes → Verified flow",
    },
    github: "https://github.com/Gauravkumar6617/magebroker",
  },
  {
    slug: "relieftrace",
    updated: "2026-12-02",
    title: "ReliefTrace",
    event: "DEV Weekend Challenge",
    summary:
      "Disaster-relief dashboard that makes physical aid verifiable, with Snowflake data, Solana receipts and Gemini briefings.",
    problem:
      "Relief contributions are hard to verify: it is difficult to see what physical aid reached which district, and where need is highest.",
    built: [
      "Anyone can log a contribution without an account; each is stored in Snowflake and anchored to a public Solana devnet memo transaction that can be verified.",
      "District-level need tracking from affected-population data, with SQL-backed dashboard panels and Redis caching.",
      "Google Gemini situation briefings that rank districts by urgency, plus natural-language questions over the live data.",
      "Live SSE updates, PDF export and email confirmation.",
    ],
    result: "Live updates via Server-Sent Events, Snowflake analytics and Solana devnet delivery tracking.",
    tech: ["FastAPI", "React", "Vite", "Snowflake", "Redis", "Solana", "Google Gemini"],
    image: {
      // [[TODO: replace with a screenshot taken once the dashboard data loads]]
      src: "https://res.cloudinary.com/dkzxqnz5m/image/upload/v1790527024/ReliefTrace_Aid_you_can_actually_verify_1_yqkea8.png",
      alt: "ReliefTrace dashboard headed 'Aid you can actually verify', with a form to log a relief contribution and a district-needs-by-urgency panel",
    },
    github: "https://github.com/Gauravkumar6617/ReliefTrace-mono-repo",
    // Hidden: Snowflake trial ended, so the live app never finishes loading. Restore once billing/backend is fixed.
    demo: "[[TODO: restore https://relief-trace-mono-repo.vercel.app/]]",
  },
  {
    slug: "healthbridge",
    updated: "2026-12-02",
    title: "HealthBridge",
    event: "Healthcare hackathon", // [[TODO: hackathon name]]
    summary:
      "FastAPI + React platform with symptom checks, risk-based telemedicine escalation and appointments.",
    problem: "Patients don't know when their symptoms need a doctor.",
    built: [
      "Symptom checks that score risk and escalate higher-risk cases to a telemedicine consultation.",
      "Appointment booking.",
    ],
    result: "A risk report that sends high-risk users straight to a telemedicine consult.",
    tech: ["FastAPI", "React"],
    image: undefined, // [[TODO: HealthBridge screenshot { src, alt }]]
    github: "[[TODO: HealthBridge GitHub URL]]",
    demo: "[[TODO: HealthBridge demo URL]]",
  },
  {
    slug: "blogbyte",
    updated: "2026-12-02",
    title: "BlogByte",
    summary:
      "Full-stack blog platform with Google/GitHub sign-in and a Groq-powered AI writing assistant.",
    problem: "[[TODO: problem BlogByte solves]]",
    built: [
      "Monorepo with a React (Vite) frontend and a FastAPI backend, deployed to Vercel.",
      "Google and GitHub OAuth through Supabase Auth.",
      "AI writing assistant in the editor, powered by Groq.",
      "Supabase (PostgreSQL) for data, Redis for caching, Doppler for secrets management.",
    ],
    result: "[[TODO: BlogByte result]]",
    tech: ["FastAPI", "React", "Vite", "Supabase", "PostgreSQL", "Redis", "Groq"],
    image: {
      // [[TODO: replace with a clean screenshot; this one shows browser chrome and the desktop taskbar]]
      src: "https://res.cloudinary.com/dkzxqnz5m/image/upload/v1783613479/home_x4udfy.png",
      alt: "BlogByte home page with the 'Where experts share actual insights' hero and the BlogByte Assistant chat panel",
    },
    github: "[[TODO: BlogByte GitHub URL]]",
    demo: "https://blog-byte-mono-repo.vercel.app",
  },
];

export const projects = all.filter((p) => !p.draft);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectLinks = (p: Project) =>
  [
    { label: "View code", url: p.github },
    { label: "Live demo", url: p.demo },
    { label: "Video", url: p.video },
  ].filter((l): l is { label: string; url: string } => filled(l.url));

export { filled };
