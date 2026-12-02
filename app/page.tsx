import Hero from "./components/sections/Hero";
import Proof from "./components/sections/Proof";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import About from "./components/sections/About";
import HowIWork from "./components/sections/HowIWork";
import Testimonials from "./components/sections/Testimonials";
import Faq from "./components/sections/Faq";
import Contact from "./components/sections/Contact";
import JsonLd from "./components/JsonLd";
import { site, faq } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { jsonLd, person, website, professionalService, faqPage } from "@/lib/schema";

export const metadata = pageMeta({ title: site.brand, description: site.metaDescription, path: "/", absolute: true });

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd json={jsonLd(person(), website(), professionalService(), faqPage(faq))} />
      <Hero />
      <Proof />
      <Services />
      <Projects />
      <About />
      <div className="wrap"><HowIWork /></div>
      <Testimonials />
      <div className="wrap"><Faq /></div>
      <Contact />
    </main>
  );
}
