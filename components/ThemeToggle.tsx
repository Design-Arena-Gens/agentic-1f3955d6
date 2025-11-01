"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = (resolvedTheme ?? theme) === "dark";
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 glass hover:scale-[1.02] active:scale-[0.99] transition-transform"
    >
      {mounted && (isDark ? <Sun size={16} /> : <Moon size={16} />)}
      <span className="hidden sm:inline text-xs">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
