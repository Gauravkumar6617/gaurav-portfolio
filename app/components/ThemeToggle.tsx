"use client";

import { Moon, Sun } from "lucide-react";

// The inline script in layout.tsx sets the initial class before paint; this only flips and remembers it.
export default function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={() => {
        const dark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("theme", dark ? "dark" : "light");
      }}
      className="rounded-lg p-2 text-muted transition-colors hover:text-fg"
    >
      <Moon size={18} aria-hidden="true" className="dark:hidden" />
      <Sun size={18} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
