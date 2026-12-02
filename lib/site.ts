// Single source for site-wide facts and links.
// Any value still containing "[[TODO" is treated as missing and hidden on the site.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://gaurav-portfolio-three-chi.vercel.app"
).replace(/\/$/, "");

export const filled = (v?: string): v is string => !!v && !v.includes("[[TODO");

export const site = {
  name: "Gaurav Kumar",
  title: "Python Backend & AI Automation Developer",
  subline: "FastAPI · n8n · AI Agents",
  offer:
    "I build FastAPI backends, AI chatbots and n8n automations for startups and small businesses, and keep production systems running.",
  metaTitle: "Gaurav Kumar — Python Backend & AI Automation Developer (FastAPI, n8n)",
  metaDescription:
    "Freelance Python backend & AI automation developer. FastAPI APIs, AI chatbots and n8n workflows, built and supported in production.",
  availability: "20 hrs/week",
  timezone: "IST (UTC+5:30), overlaps with UK/EU mornings",
  yearsExperience: "2+",
  rate: "$19/hr, or fixed-price from $150 (negotiable)",
  resumePath: "/Gaurav_Kumar_Resume.pdf", // shown only once the file exists in /public
  links: {
    email: "gauravkumar94527@gmail.com",
    github: "https://github.com/Gauravkumar6617",
    linkedin: "https://www.linkedin.com/in/gauravkumarpy/",
    upwork: "https://www.upwork.com/freelancers/~01150e370b863f26e9",
    contra: "[[TODO: Contra profile URL]]",
    fiverr: "[[TODO: Fiverr profile URL]]",
    booking: "[[TODO: Calendly/Cal.com link]]",
    // Country code + number, e.g. "919876543210". All WhatsApp buttons stay hidden until this is set.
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

export const testimonials = [
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
  { quote: "[[TODO: testimonial text]]", name: "[[TODO: name]]", role: "[[TODO: role, company]]" },
].filter((t) => filled(t.quote) && filled(t.name));
