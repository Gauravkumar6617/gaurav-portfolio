// Service landing pages. Facts only from the rest of the site; "[[TODO" items are hidden.
import { site, filled } from "./site";

export type Service = {
  slug: string;
  title: string; // card H3 + breadcrumb
  h1: string;
  metaTitle: string; // ≤ 45 chars, " | Gaurav Kumar" is appended
  metaDescription: string; // ≤ 155 chars
  short: string;
  intro: string;
  whoFor: string[];
  problems: string[];
  deliverables: string[];
  tech: string[];
  related: string[]; // project slugs
  faq: { q: string; a: string }[];
  updated: string;
};

const priceAnswer = {
  q: "How much does it cost?",
  a: `Rates start at ${site.rate}. Price is negotiable; every project gets a fixed scope and quote before work starts.`,
};

const all: Service[] = [
  {
    slug: "fastapi-development",
    title: "FastAPI backends & APIs",
    h1: "FastAPI developer for hire: backends and REST APIs",
    metaTitle: "FastAPI Development Services",
    metaDescription:
      "Hire a freelance FastAPI developer for REST APIs, authentication, PostgreSQL/Redis or Supabase data layers and production deployment. From $19/hr.",
    short: "REST APIs, authentication, PostgreSQL/Redis or Supabase, deployment.",
    intro:
      "I'm a freelance Python developer who builds FastAPI backends and REST APIs for startups and small businesses. I build the backend end to end: data model, endpoints, authentication and deployment, written so your team can keep running it after handover.",
    whoFor: [
      "Startups that need an API behind a web or mobile app.",
      "Small businesses moving a manual process or spreadsheet into a proper backend.",
      "Teams with a Python backend that needs new endpoints or integrations.",
    ],
    problems: [
      "You need an API for a new product and want it built properly the first time.",
      "Your current backend is hard to change or keeps breaking.",
      "You need authentication added to an existing API.",
      "Your backend has to talk to third-party services such as payments or messaging.",
    ],
    deliverables: [
      "A FastAPI service with documented REST endpoints (FastAPI generates interactive OpenAPI docs).",
      "A PostgreSQL or Supabase data layer, with Redis where caching helps.",
      "Authentication for your users or clients.",
      "Deployment to production and a handover with docs.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Supabase"],
    related: ["blogbyte", "relieftrace", "healthbridge", "hookforge"],
    faq: [
      priceAnswer,
      {
        q: "Can you work on an existing codebase?",
        a: "Yes. Production support on live systems is part of my day job at Singsys, so picking up an existing backend is normal work for me.",
      },
      {
        q: "What do I get at the end?",
        a: "The code and documentation at handover, with weekly updates while the work is in progress.",
      },
      { q: "How long does a FastAPI MVP take?", a: site.mvpTimeline },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "ai-chatbots-and-agents",
    title: "AI chatbots & agents",
    h1: "AI chatbot developer: assistants, RAG and tool-calling agents",
    metaTitle: "AI Chatbot & Agent Development",
    metaDescription:
      "Freelance AI chatbot developer: LLM assistants, RAG over your own documents and tool-calling agents, built on a Python/FastAPI backend. From $19/hr.",
    short: "LLM-powered assistants, RAG over your documents, tool-calling agents.",
    intro:
      "I build AI chatbots and agents on top of LLM APIs: assistants that answer from your own documents (RAG), and agents that call tools to act in your systems. The backend is Python and FastAPI, so the AI part sits inside a normal, testable service.",
    whoFor: [
      "Businesses that want a website or support assistant that answers from their own content.",
      "Teams that want an internal assistant over documents, policies or data.",
      "Products that need an AI feature, such as writing help or summaries, added to an existing app.",
    ],
    problems: [
      "Customers keep asking questions whose answers are already in your docs.",
      "Staff spend time searching documents for answers.",
      "A generic chatbot makes up answers instead of using your data.",
      "You want an agent that completes a task, not just a chat window.",
    ],
    deliverables: [
      "An assistant or agent connected to an LLM API.",
      "RAG over your documents, so answers come from your content.",
      "Tool-calling, so the agent can act on your systems through their APIs.",
      "A FastAPI backend, deployed, with handover docs.",
    ],
    tech: ["Python", "FastAPI", "LLM APIs", "RAG", "AI agents"],
    related: ["magebroker", "blogbyte", "relieftrace"],
    faq: [
      priceAnswer,
      {
        q: "Can the chatbot answer from my own documents?",
        a: "Yes, with retrieval-augmented generation (RAG): your documents are indexed and the assistant answers from the relevant passages instead of from general knowledge.",
      },
      {
        q: "Which AI models have you worked with?",
        a: "My projects have used Google Gemini, Groq and IBM Bob. The model is chosen per project.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "n8n-automation",
    title: "Workflow automation with n8n",
    h1: "n8n automation developer: connect your tools, drop the manual work",
    metaTitle: "n8n Automation Developer",
    metaDescription:
      "Freelance n8n automation developer: lead capture, CRM, email, Slack and WhatsApp workflows, webhooks, and custom Python steps where needed. From $19/hr.",
    short: "Lead capture, CRM/email/Slack/WhatsApp automations, webhooks.",
    intro:
      "As an n8n automation developer I connect the tools you already use, such as your CRM, email, Slack and WhatsApp, so repetitive work runs on its own. n8n workflows are visual, so you can see and adjust what runs, and I add a Python/FastAPI service when a step needs more than n8n offers.",
    whoFor: [
      "Small businesses copying leads and data between tools by hand.",
      "Teams that want a Slack or WhatsApp message when something happens.",
      "Founders who want automation they can see and edit, not a black box.",
    ],
    problems: [
      "Leads from forms or ads are copied into the CRM by hand.",
      "Follow-up emails and messages are sent manually and sometimes forgotten.",
      "Two systems need to stay in sync.",
      "A webhook from one service needs to trigger work in another.",
    ],
    deliverables: [
      "n8n workflows for lead capture, notifications and data sync.",
      "Webhook endpoints, with a custom FastAPI service where a step needs code.",
      "WhatsApp messaging through Twilio.",
      "Handover docs that explain each workflow.",
    ],
    tech: ["n8n", "Webhooks", "REST APIs", "Python", "Twilio"],
    related: ["hookforge"],
    faq: [
      priceAnswer,
      {
        q: "What is n8n and when should I use it?",
        a: "n8n is a workflow automation tool that connects apps and APIs through triggers and steps you can see and edit. Use it when work moves between tools after an event or on a schedule.",
      },
      {
        q: "Can n8n be self-hosted?",
        a: "Yes. n8n can run on n8n's own cloud or be self-hosted on your server.",
      },
    ],
    updated: "2026-12-02",
  },
  {
    slug: "production-support",
    title: "Maintenance & production support",
    h1: "Maintenance and production support for live systems",
    metaTitle: "Maintenance & Production Support",
    metaDescription:
      "Freelance developer for maintenance of live systems: bug fixes, upgrades, Stripe/PayNow payment fixes and Twilio/WhatsApp messaging. Price negotiable.",
    short: "Ongoing maintenance, debugging live systems, payment and messaging fixes.",
    intro:
      "I take maintenance projects: I fix, upgrade and look after live systems you already run. At Singsys I do production support on a healthcare telemedicine platform and keep live e-commerce stores upgraded and secure, so debugging under real traffic and shipping careful fixes is my day-to-day work.",
    whoFor: [
      "Businesses whose payment, messaging or sync integration is failing.",
      "Teams without a developer who need someone to keep a live system healthy.",
      "Owners of stores or apps that are behind on upgrades.",
    ],
    problems: [
      "Payments fail or are recorded wrongly (Stripe, PayNow).",
      "Messages or OTPs are not delivered (Twilio, WhatsApp).",
      "Data between two systems is out of sync.",
      "Upgrades keep getting postponed because something might break.",
    ],
    deliverables: [
      "Ongoing maintenance of existing systems: bug fixes, upgrades and security updates.",
      "Root-cause diagnosis and a fix, not a workaround.",
      "Payment gateway and messaging integration fixes.",
      "Upgrade planning and verified, careful changes.",
      "A written summary of what changed and why.",
    ],
    tech: ["Python", "Stripe", "PayNow", "Twilio", "WhatsApp"],
    related: ["magebroker", "wrklyst"],
    faq: [
      priceAnswer,
      {
        q: "Can you work on a system you didn't build?",
        a: "Yes. My production support work at Singsys is on live systems: a healthcare telemedicine platform and e-commerce stores.",
      },
      {
        q: "Do you take ongoing maintenance projects?",
        a: `Yes. Maintenance is billed hourly from $19/hr or as a fixed price, and the price is negotiable. I have about ${site.availability} available.`,
      },
    ],
    updated: "2026-12-02",
  },
];

export const services = all.map((s) => ({ ...s, faq: s.faq.filter((f) => filled(f.a)) }));
export const getService = (slug: string) => services.find((s) => s.slug === slug);
