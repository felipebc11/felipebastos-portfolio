"use client";

import { Moon, Sun } from "lucide-react";
import { useState } from "react";

import { getNextTheme, THEME_STORAGE_KEY, type ResolvedTheme } from "@/lib/theme";

function resolveTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return "dark";
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Storage can be unavailable in strict privacy modes.
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: ResolvedTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ResolvedTheme>(resolveTheme);

  function toggleTheme() {
    const nextTheme = getNextTheme(theme);
    setTheme(nextTheme);
    applyTheme(nextTheme);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Keep the in-memory and DOM theme even if persistence is unavailable.
    }
  }

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button className="icon-button" type="button" onClick={toggleTheme} aria-label={label}>
      <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
    </button>
  );
}
