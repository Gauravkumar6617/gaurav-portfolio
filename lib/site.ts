// Single source for site-wide facts. Pages, JSON-LD and /llms*.txt all read from here.
// Any value still containing "[[TODO" is treated as missing and hidden on the site.

// [[TODO: custom domain — when you add one, set NEXT_PUBLIC_SITE_URL; nothing else changes]]
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://gaurav-portfolio-three-chi.vercel.app"
).replace(/\/$/, "");

export const filled = (v?: string): v is string => !!v && !v.includes("[[TODO");

const title = "Python Backend & AI Automation Developer";

export const site = {
  name: "Gaurav Kumar",
  title,
  brand: `Gaurav Kumar — ${title}`, // use exactly this on every profile
  subline: "FastAPI · n8n · AI Agents",
  offer:
    "I build FastAPI backends, AI chatbots and n8n automations for startups and small businesses, and keep production systems running.",
  metaDescription:
    "Freelance Python backend & AI automation developer. FastAPI APIs, AI chatbots and n8n workflows, built and supported in production.",
  updated: "2026-12-02", // bump when you change site content
  city: "Lucknow",
  country: "India",
  availability: "20 hrs/week",
  timezone: "IST (UTC+5:30), overlaps with UK/EU mornings",
  yearsExperience: "2+",
  rate: "$19/hr, or fixed-price from $150 (negotiable)",
  openTo: "Open to new builds & maintenance projects",
  priceRange: "From $19/hr; fixed-price from $150",
  mvpTimeline: "[[TODO: typical timeline for a FastAPI MVP]]",
  knowsAbout: ["Python", "FastAPI", "n8n", "AI agents", "PostgreSQL", "Redis", "Docker", "Supabase"],
  process: ["Free 15-min call", "Fixed scope & quote", "Weekly updates", "Handover with docs"],
  // Public, verifiable MSME registration (Govt. of India).
  udyam: "UDYAM-UP-50-0268698",
  udyamUrl: "https://udyamregistration.gov.in/",
  links: {
    email: "gauravkumar94527@gmail.com",
    github: "https://github.com/Gauravkumar6617",
    linkedin: "https://www.linkedin.com/in/gauravkumarpy/",
    upwork: "https://www.upwork.com/freelancers/~01150e370b863f26e9",
    contra: "[[TODO: Contra profile URL]]",
    fiverr: "[[TODO: Fiverr profile URL]]",
    booking: "[[TODO: Calendly/Cal.com link]]",
    // Country code + number. All WhatsApp buttons stay hidden until this is set.
    whatsappNumber: "919452778998",
  },
};

const waDigits = filled(site.links.whatsappNumber) ? site.links.whatsappNumber.replace(/\D/g, "") : "";
export const whatsappUrl = waDigits
  ? `https://wa.me/${waDigits}?text=${encodeURIComponent("Hi Gaurav, I found your portfolio and I'd like to discuss a project.")}`
  : "";

export const freelanceProfiles = [
  { name: "Upwork", url: site.links.upwork },
  { name: "Contra", url: site.links.contra },
  { name: "Fiverr", url: site.links.fiverr },
].filter((p) => filled(p.url));

// Real facts only. Shown in the proof strip under the hero.
export const proof = [
  { value: site.yearsExperience, label: "years in production" },
  { value: "9", label: "client projects maintained" },
  { value: "10", label: "personal projects built" },
  { value: "1", label: "local freelance project" },
  { value: "110+", label: "tools live on wrklyst.com" },
];

// Third person, answer-first: written to be quoted by AI assistants.
export const aboutThirdPerson = [
  `Gaurav Kumar is a freelance Python backend and AI automation developer based in ${site.city}, ${site.country}. He builds FastAPI backends, AI chatbots and agents, and n8n automations for startups and small businesses, and supports production systems.`,
  "Since 2024 he has worked as a software engineer at Singsys, doing production support on a healthcare telemedicine platform (Stripe and PayNow payment fixes, an HL7 lab-results integration, clinic system sync), building WhatsApp OTP login with Twilio, and keeping two live e-commerce stores upgraded and secure.",
  "He also built and runs wrklyst.com on his own, a live tools platform with 110+ free PDF, image, writing and developer tools.",
];

export const quickFacts = [
  { label: "Based in", value: `${site.city}, ${site.country}` },
  { label: "Time zone", value: site.timezone },
  { label: "Availability", value: `${site.availability} for freelance work` },
  { label: "Rate", value: site.rate },
  { label: "Stack", value: site.knowsAbout.join(", ") },
  { label: "Registered", value: `MSME (Udyam) · ${site.udyam}` },
  { label: "Hire", value: "Contact form, email, WhatsApp or Upwork" },
];

export const roles = [
  {
    year: "Dec 2024 — Present",
    company: "Singsys",
    role: "Software Engineer (Python / Full Stack)",
    bullets: [
      "Production support on a healthcare telemedicine platform (Python, FastAPI, PostgreSQL): fixed appointment failures caused by branch-mapping and clinic-system sync errors.",
      "Restored lab-result processing for about 811 patients by diagnosing HL7 parser failures after a lab changed its format.",
      "Resolved Stripe (card, PayNow webhooks) and 2C2P payment reconciliation issues, including duplicate payments, and traced stuck payments under HTTP 429 rate limits.",
      "Built WhatsApp OTP login with Twilio; wrote transaction-safe PostgreSQL scripts for patient-data fixes.",
      "Maintain two live Magento 2 e-commerce stores: daily tickets, new features, Zoho CRM integration, upgrades and security fixes.",
    ],
  },
  { year: "2024", company: "Founder Code", role: "Intern", bullets: ["Worked on full-stack development projects"] },
  {
    year: "2024",
    company: "Mecatredz Technology",
    role: "Industrial Training",
    bullets: ["Industrial training in software development"],
  },
];

export const education = [
  { year: "2026 — Present", degree: "BCA (Bachelor of Computer Applications)", institution: "Integral University, Lucknow" },
  { year: "2024", degree: "Diploma in Information Technology", institution: "Hewett Polytechnic, Lucknow" },
];

export const skills = [
  { title: "Backend", skills: ["Python", "FastAPI", "REST APIs", "SQLAlchemy", "Webhooks", "JWT", "OAuth"] },
  { title: "AI & Automation", skills: ["LLM APIs", "AI agents", "MCP", "RAG", "pgvector", "n8n"] },
  { title: "Data & DevOps", skills: ["PostgreSQL", "Redis", "Supabase", "Docker", "GitHub Actions", "Linux", "Prometheus", "Grafana"] },
  { title: "Integrations", skills: ["Stripe", "2C2P", "Twilio", "Zoho CRM", "Magento 2"] },
  { title: "Languages", skills: ["Python", "SQL", "JavaScript", "TypeScript", "PHP", "Rust"] },
];

// From the resume; work in progress, shown only on /resume.
export const building = [
  { name: "OpsPilot", what: "AI agent that finds root causes of production incidents from logs, metrics and runbooks via MCP tools.", tech: "Python, FastAPI, MCP, pgvector, OpenTelemetry" },
  { name: "LogSieve", what: "Python library with a multithreaded Rust core that filters large JSON log files by time, level and regex.", tech: "Rust, Python, PyO3" },
];

export const faq = [
  {
    q: "What does Gaurav Kumar build?",
    a: "FastAPI backends and REST APIs, AI chatbots and agents (including RAG over your own documents), and n8n workflow automations. He also fixes and supports live production systems, such as payment and messaging integrations.",
  },
  { q: "What is his rate?", a: `His rate is ${site.rate}. Price is negotiable and agreed before work starts.` },
  {
    q: "Does he take maintenance projects?",
    a: "Yes. He takes maintenance and support work on existing systems (bug fixes, upgrades, security updates and integration fixes) as well as new builds. Price is negotiable.",
  },
  {
    q: "Which time zone does he work in?",
    a: `He is based in ${site.city}, ${site.country} and works in IST (UTC+5:30), which overlaps with UK and EU mornings.`,
  },
  {
    q: "Does he take fixed-price projects?",
    a: "Yes. Fixed-price projects start at $150. Scope and quote are agreed before work starts, with weekly updates and a handover with docs at the end.",
  },
  { q: "How much time can he give a project?", a: `He has about ${site.availability} available for freelance work.` },
  {
    q: "What is n8n automation and when should I use it?",
    a: "n8n is a workflow automation tool that connects apps and APIs through triggers and steps you can see and edit. Use it when work moves between tools after an event or on a schedule, such as a new lead, a form submission or a daily report.",
  },
  { q: "How fast can a FastAPI MVP be built?", a: site.mvpTimeline },
  {
    q: "How do I hire him?",
    a: `Use the contact form on this site, email ${site.links.email}, message him on WhatsApp, or hire him through Upwork.`,
  },
].filter((f) => filled(f.a));

export const testimonials = [
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
].filter((t) => filled(t.quote) && filled(t.name));

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
