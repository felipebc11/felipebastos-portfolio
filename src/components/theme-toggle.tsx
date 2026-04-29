"use client";

import { Moon, Sun } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import {
  getNextTheme,
  resolveThemePreference,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
} from "@/lib/theme";

const serverTheme: ResolvedTheme = "dark";
const subscribe = () => () => undefined;

function readStoredTheme(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Storage can be unavailable in strict privacy modes.
    return null;
  }
}

function prefersDark() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function resolveTheme(): ResolvedTheme {
  if (typeof window === "undefined") {
    return serverTheme;
  }

  return resolveThemePreference(readStoredTheme(), prefersDark);
}

function applyTheme(theme: ResolvedTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function ThemeToggle() {
  const resolvedTheme = useSyncExternalStore(subscribe, resolveTheme, () => serverTheme);
  const [selectedTheme, setSelectedTheme] = useState<ResolvedTheme | null>(null);
  const theme = selectedTheme ?? resolvedTheme;

  function toggleTheme() {
    const nextTheme = getNextTheme(theme);
    setSelectedTheme(nextTheme);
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
