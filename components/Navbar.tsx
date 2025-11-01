"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-white/60 dark:bg-black/40">
      <div className="section py-4 flex items-center justify-between">
        <Link href="#" className="font-semibold gradient-text">dev.folio</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-brand-400 transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
