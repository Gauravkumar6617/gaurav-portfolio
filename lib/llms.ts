// Builds /llms.txt and /llms-full.txt from the same data the pages render, so they never go stale.
import { SITE_URL, site, filled, aboutThirdPerson, quickFacts, roles, faq } from "./site";
import { services } from "./services";
import { projects, projectLinks } from "./projects";

const bullets = (xs: string[]) => xs.filter(filled).map((x) => `- ${x}`).join("\n");

export function llmsTxt() {
  return `# ${site.brand}

> ${site.offer} Based in ${site.city}, ${site.country} (IST). ${site.rate}.

## Main
- [Home](${SITE_URL}/): Services, case studies, about, FAQ and contact.
- [All projects](${SITE_URL}/projects): Every case study with problem, build and result.
- [Services](${SITE_URL}/services): The four services in one place.
- [Pricing](${SITE_URL}/pricing): Hourly, fixed-price and maintenance rates (negotiable).
- [Resume](${SITE_URL}/resume): Experience, skills, projects and education; printable as PDF.
- [Contact](${SITE_URL}/#contact): Contact form, email ${site.links.email}, WhatsApp, Upwork.

## Services
${services.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.short}`).join("\n")}

## Case studies
${projects.map((p) => `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.summary}`).join("\n")}

## Optional
- [Full text of this site](${SITE_URL}/llms-full.txt)
`;
}

export function llmsFullTxt() {
  const svc = services
    .map(
      (s) => `## Service: ${s.title}
URL: ${SITE_URL}/services/${s.slug}

${s.intro}

Who it's for:
${bullets(s.whoFor)}

Problems solved:
${bullets(s.problems)}

What you get:
${bullets(s.deliverables)}

Tech: ${s.tech.join(", ")}
Starting price: ${site.rate}

${s.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}`,
    )
    .join("\n\n");

  const work = projects
    .map((p) =>
      [
        `## Case study: ${p.title}`,
        `URL: ${SITE_URL}/projects/${p.slug}`,
        p.event && `Context: ${p.event}`,
        `Summary: ${p.summary}`,
        filled(p.problem) && `Problem: ${p.problem}`,
        `What was built:\n${bullets(p.built)}`,
        filled(p.result) && `Result: ${p.result}`,
        p.tech.length && `Tech: ${p.tech.join(", ")}`,
        ...projectLinks(p).map((l) => `${l.label}: ${l.url}`),
        `Last updated: ${p.updated}`,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");

  return `# ${site.brand}

${site.offer}

## About Gaurav Kumar
${aboutThirdPerson.join("\n\n")}

${quickFacts.map((f) => `- ${f.label}: ${f.value}`).join("\n")}
- Udyam (MSME) registration: ${site.udyam}, verifiable at ${site.udyamUrl}

## Experience
${roles.map((r) => `### ${r.role}, ${r.company} (${r.year})\n${bullets(r.bullets)}`).join("\n\n")}

## How he works
${site.process.map((s, i) => `${i + 1}. ${s}`).join("\n")}

${svc}

${work}

## FAQ
${faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

## Contact
- Site: ${SITE_URL}/#contact
- Email: ${site.links.email}
${[site.links.github, site.links.linkedin, site.links.upwork].filter(filled).map((u) => `- ${u}`).join("\n")}

Last updated: ${site.updated}
`;
}
