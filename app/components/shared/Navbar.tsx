"use client";

import { Home, Wrench, User, Briefcase, FolderGit2, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const items = [
  { id: "hero", label: "Home", Icon: Home },
  { id: "services", label: "Services", Icon: Wrench },
  { id: "about", label: "About", Icon: User },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  // Highlight whichever section is crossing the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActiveSection(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [isHome]);

  const scrollToSection = (id: string) => {
    if (!isHome) {
      router.push(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav aria-label="Main" className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-3 bg-[#1a1a1a]/80 backdrop-blur-lg px-4 py-2 rounded-2xl border border-white/10 shadow-2xl">
        {items.map(({ id, label, Icon }) => (
          <NavItem
            key={id}
            icon={<Icon size={18} aria-hidden="true" />}
            label={label}
            active={isHome && activeSection === id}
            onClick={() => scrollToSection(id)}
          />
        ))}
      </div>
    </nav>
  );
}

function NavItem({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={`p-2.5 rounded-xl cursor-pointer transition-all ${
        active
          ? "bg-white text-black"
          : "text-zinc-400 hover:text-white hover:bg-zinc-800"
      }`}
    >
      {icon}
    </button>
  );
}
