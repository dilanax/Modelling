import { useEffect, useState } from "react";
import { Palette } from "lucide-react";

export const THEMES = [
  {
    id: "obsidian-gold",
    name: "Champagne Obsidian",
    bg: "#0E0D0C",
    accent: "#D4AF6A",
  },
  {
    id: "midnight-sapphire",
    name: "Midnight Sapphire",
    bg: "#090D16",
    accent: "#7CC4FA",
  },
  {
    id: "emerald-noir",
    name: "Emerald Rose",
    bg: "#08100D",
    accent: "#E2A97E",
  },
  {
    id: "ivory-editorial",
    name: "Ivory Editorial",
    bg: "#FAF7F2",
    accent: "#9E7432",
  },
];

const STORAGE_KEY = "dilan-portfolio-theme";

export default function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEY) || "obsidian-gold";
    }
    return "obsidian-gold";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", activeTheme);
    localStorage.setItem(STORAGE_KEY, activeTheme);
  }, [activeTheme]);

  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-2.5 py-1.5 backdrop-blur-md"
      role="group"
      aria-label="Color theme selector"
    >
      <Palette className="mr-1 h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      {THEMES.map((theme) => {
        const isSelected = activeTheme === theme.id;
        return (
          <button
            key={theme.id}
            type="button"
            onClick={() => setActiveTheme(theme.id)}
            title={theme.name}
            aria-label={`Switch to ${theme.name} theme`}
            aria-pressed={isSelected}
            className={`relative h-5 w-5 rounded-full border transition-all duration-200 ${
              isSelected
                ? "scale-110 border-[var(--text-primary)] ring-2 ring-[var(--accent)]/60"
                : "border-[var(--border-subtle)] opacity-75 hover:scale-105 hover:opacity-100"
            }`}
            style={{
              background: `linear-gradient(135deg, ${theme.bg} 48%, ${theme.accent} 52%)`,
            }}
          />
        );
      })}
    </div>
  );
}
