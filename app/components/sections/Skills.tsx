import { Code2, Bot, Database, Zap, Server } from "lucide-react";

const skillCategories = [
  { title: "Backend", icon: Server, skills: ["Python", "FastAPI", "Express.js", "Node.js", "REST APIs"] },
  { title: "AI & Automation", icon: Bot, skills: ["LLM APIs", "AI agents", "RAG", "n8n"] },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["PostgreSQL", "Redis", "Supabase", "Git"],
  },
  { title: "Frontend", icon: Zap, skills: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Languages", icon: Code2, skills: ["Python", "JavaScript", "TypeScript", "SQL"] },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-5xl font-bold tracking-tight">SKILLS</h2>
      <p className="text-zinc-400 mt-2 mb-12">The stack I build and support production systems with</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map(({ title, icon: Icon, skills }) => (
          <div key={title} className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-[24px] p-7 border border-zinc-700">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <Icon size={24} className="text-orange-500" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="text-sm text-zinc-200 border border-zinc-700 rounded-full px-3 py-1">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
