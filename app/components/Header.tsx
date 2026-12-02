import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import { nav } from "./nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-dashed border-ink/25 print:hidden bg-bg/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-3">
        <Link href="/" className="mr-auto font-hand text-2xl font-bold leading-none">
          Gaurav<span className="text-accent-text">.</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <Link href="/#contact" className="btn-primary !px-4 !py-2">
          Hire me
        </Link>
        <MobileMenu />
      </div>
    </header>
  );
}
