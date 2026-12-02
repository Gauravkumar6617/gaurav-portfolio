import { GraduationCap } from "lucide-react";

const education = [
  {
    year: "2026 — Present",
    degree: "BCA",
    institution: "Integral University",
    description: "Pursuing Bachelor of Computer Applications",
  },
  {
    year: "2021 — 2024",
    degree: "Diploma",
    institution: "Hewett Polytechnic",
    description: "Completed Diploma studies",
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <h2 className="text-4xl font-bold flex items-center gap-3 mb-10">
        <GraduationCap size={40} className="text-orange-500" aria-hidden="true" />
        EDUCATION
      </h2>
      <div>
        {education.map((item) => (
          <div key={item.degree} className="border-t border-zinc-800 py-8 hover:bg-zinc-900/50 transition px-4 rounded-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <span className="text-zinc-400 font-mono text-sm md:w-36 flex-shrink-0">{item.year}</span>
              <div className="md:flex-1">
                <h3 className="text-xl font-bold text-white mb-1">{item.degree}</h3>
                <p className="text-orange-400 font-semibold text-sm mb-2">{item.institution}</p>
                <p className="text-zinc-400 text-sm">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
