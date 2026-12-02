import { pageMeta } from "@/lib/seo";
import { site, fmtDate } from "@/lib/site";
import { jsonLd, professionalService } from "@/lib/schema";
import JsonLd from "../components/JsonLd";
import Breadcrumbs from "../components/Breadcrumbs";
import HireCta from "../components/HireCta";
import { RobotParade } from "../components/Mascot";
import { ServiceGrid } from "../components/sections/Services";
import HowIWork from "../components/sections/HowIWork";

export const metadata = pageMeta({
  title: "Services: FastAPI, AI agents & n8n",
  description:
    "Freelance services by Gaurav Kumar: FastAPI backends, AI chatbots and agents, n8n automation, and maintenance of live systems. From $19/hr, negotiable.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main" className="wrap py-10 md:py-16">
      <JsonLd json={jsonLd(professionalService())} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <header className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[clamp(2.2rem,1.6rem+2.4vw,3.4rem)] leading-tight">
            Four things I do <span className="hl">really well</span>
          </h1>
          <p className="mt-3 max-w-[65ch] text-lg text-muted">
            Pick one, or combine them: a FastAPI backend with an AI assistant on top and n8n moving the data around.
            New builds or maintenance of what you already run. {site.rate}.
          </p>
          <p className="mt-2 text-sm text-muted">Last updated <time dateTime={site.updated}>{fmtDate(site.updated)}</time></p>
        </div>
        <RobotParade slugs={["fastapi-development", "ai-chatbots-and-agents", "n8n-automation", "production-support"]} />
      </header>
      <ServiceGrid />
      <HowIWork />
      <HireCta title="Not sure which one you need?" />
    </main>
  );
}
