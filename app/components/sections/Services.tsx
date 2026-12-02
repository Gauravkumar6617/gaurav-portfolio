import { Server, Bot, Workflow, LifeBuoy } from "lucide-react";
import { site, filled } from "@/lib/site";

const services = [
  {
    title: "FastAPI backends & APIs",
    icon: Server,
    examples: [
      "REST APIs with authentication",
      "PostgreSQL / Redis data layers, or Supabase",
      "Deployment to production",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Supabase"],
  },
  {
    title: "AI chatbots & agents",
    icon: Bot,
    examples: [
      "LLM-powered assistants for your site or team",
      "RAG: answers grounded in your own documents",
      "Tool-calling agents that act on your systems",
    ],
    tech: ["LLM APIs", "RAG", "AI agents", "FastAPI"],
  },
  {
    title: "Workflow automation with n8n",
    icon: Workflow,
    examples: [
      "Lead capture into your CRM",
      "Email, Slack and WhatsApp automations",
      "Webhook-driven integrations between your tools",
    ],
    tech: ["n8n", "Webhooks", "REST APIs"],
  },
  {
    title: "Production support & integrations",
    icon: LifeBuoy,
    examples: [
      "Debugging live systems",
      "Payment gateway fixes (Stripe, PayNow)",
      "Twilio / WhatsApp messaging and third-party data sync",
    ],
    tech: ["Stripe", "PayNow", "Twilio", "WhatsApp"],
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24">
      <h2 className="text-5xl font-bold tracking-tight">SERVICES</h2>
      <p className="text-zinc-400 mt-2 mb-12">What I can build or fix for you</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(({ title, icon: Icon, examples, tech }) => (
          <div
            key={title}
            className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-[24px] p-7 border border-zinc-700 hover:border-orange-500 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                <Icon size={24} className="text-orange-500" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
            </div>
            <ul className="space-y-2 mb-5">
              {examples.map((e) => (
                <li key={e} className="flex gap-3 text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                  {e}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span key={t} className="text-xs text-zinc-300 border border-zinc-700 rounded-full px-3 py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {filled(site.rate) && <p className="text-zinc-400 mt-6">Starting at {site.rate}</p>}
    </section>
  );
}
