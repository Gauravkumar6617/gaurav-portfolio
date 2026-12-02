export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <h2 className="text-4xl font-bold tracking-tight mb-6">ABOUT ME</h2>
      <div className="space-y-4 text-zinc-300 text-lg leading-relaxed max-w-3xl">
        <p>
          I&apos;m Gaurav, a Python developer based in India. Since 2024 I&apos;ve worked at Singsys on
          production systems: payment fixes and lab-results integrations on a healthcare platform,
          WhatsApp OTP login, and keeping live e-commerce stores upgraded and secure.
        </p>
        <p>
          Outside work I built and run{" "}
          <a href="https://wrklyst.com" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 underline">
            wrklyst.com
          </a>{" "}
          on my own: a tools platform with 110+ free tools that I designed, built and operate.
        </p>
        <p>
          As a freelancer I take on FastAPI backends, AI chatbots and agents, and n8n automations.
          I work in IST (UTC+5:30), which overlaps with UK/EU mornings.
        </p>
      </div>
    </section>
  );
}
