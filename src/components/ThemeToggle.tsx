"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function getPreferredDarkTheme() {
  if (typeof window === "undefined") return false;

  const saved = window.localStorage.getItem("theme");
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemeToggle() {
  const [dark, setDark] = useState(getPreferredDarkTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
  }

  return (
    <button
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-ink/10 bg-white text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-leaf/40 dark:border-white/10 dark:bg-white/10 dark:text-white"
      type="button"
      onClick={toggleTheme}
      aria-label="Переключить тему"
      title="Переключить тему"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
