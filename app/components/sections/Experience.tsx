const roles = [
  {
    year: "2024 — Present",
    company: "Singsys",
    role: "Software Engineer (Python / Full Stack)",
    bullets: [
      "Production support on a healthcare telemedicine platform: fixed Stripe and PayNow payment issues, an HL7 lab-results integration, and clinic system sync.",
      "Built WhatsApp OTP login with Twilio.",
      "Keep two live e-commerce stores upgraded and secure.",
    ],
  },
  {
    year: "2024",
    company: "Founder Code",
    role: "Intern",
    bullets: ["Worked on full-stack development projects"],
  },
  {
    year: "2024",
    company: "Mecatredz Technology",
    role: "Industrial Training",
    bullets: ["Industrial training in software development"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-5xl font-bold tracking-tight mb-10">EXPERIENCE</h2>
      <div>
        {roles.map((item) => (
          <div
            key={item.company}
            className="border-t border-zinc-800 py-8 hover:bg-zinc-900/50 transition px-4 rounded-xl"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <span className="text-zinc-400 font-mono text-sm md:w-36 flex-shrink-0">{item.year}</span>
              <div className="md:flex-1">
                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                <p className="text-orange-400 font-semibold text-sm mb-3">{item.company}</p>
                <ul className="space-y-2">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-zinc-300 text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
