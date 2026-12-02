import type { Metadata } from "next";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import HowIWork from "./components/sections/HowIWork";
import Testimonials from "./components/sections/Testimonials";
import Skills from "./components/sections/Skills";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import { ProfileCard } from "./components/ProfileCard";
import { SITE_URL, site, filled } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: SITE_URL,
  email: `mailto:${site.links.email}`,
  sameAs: [
    site.links.github,
    site.links.linkedin,
    site.links.upwork,
    site.links.contra,
    site.links.fiverr,
  ].filter(filled),
};

export default function HomePage() {
  return (
    <main id="top" className="bg-[#0a0a0a] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* Mobile: hero → profile card → content. Desktop: sticky card on the left spanning both rows. */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 px-6 md:px-12">
        <div className="order-2 lg:order-none lg:col-span-4 lg:row-span-2 lg:pt-24">
          <ProfileCard />
        </div>
        <div className="order-1 lg:order-none lg:col-span-8 pt-24 min-w-0">
          <Hero />
        </div>
        <div className="order-3 lg:order-none lg:col-span-8 flex flex-col min-w-0">
          <div className="space-y-32">
            <Services />
            <About />
            <Experience />
            <Projects />
            <HowIWork />
            <Testimonials />
            <Skills />
            <Education />
            <Contact />
          </div>
          <Footer />
        </div>
      </div>
    </main>
  );
}
