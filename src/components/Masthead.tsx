"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { useStudio } from "./StudioProvider";

export function Masthead() {
  const [bkkTime, setBkkTime] = useState<string>("--:--");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, showGrid, toggleGrid } = useStudio();

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: siteConfig.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setBkkTime(formatted);
      } catch {
        setBkkTime("14:30:00");
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { label: `Works [${String(projects.length).padStart(2, "0")}]`, href: "/#works" },
    { label: "Desk", href: "/#archive" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur-md rule-b transition-colors duration-300">
      <div className="editorial-container h-14 flex items-center justify-between gap-4">
        {/* Left: Studio / Designer Name */}
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-medium tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors shrink-0"
        >
          <span>{siteConfig.name}</span>
          <span className="hidden sm:inline-block h-1.5 w-1.5 bg-accent" aria-hidden="true" />
        </Link>

        {/* Center: Archival Live Metadata */}
        <div className="hidden xl:flex items-center gap-4 font-mono-meta text-ink-secondary">
          <span>
            {siteConfig.cityCode} {bkkTime} ICT
          </span>
          <span className="text-ink/25">/</span>
          <span>{siteConfig.edition}</span>
        </div>

        {/* Right: Minimal Navigation + Studio Controls (Grid [G] + Paper/Darkroom) */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link font-mono-meta text-ink hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="h-3.5 w-[1px] bg-ink/20" aria-hidden="true" />

          {/* Studio Tool Toggles */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleGrid}
              title="Toggle 12-Column Swiss Print Grid (Shortcut: G)"
              className={`px-2 py-1 font-mono-meta border transition-colors cursor-pointer ${
                showGrid
                  ? "border-accent bg-accent text-[#FAF9F5]"
                  : "border-ink/20 text-ink-secondary hover:text-ink hover:border-ink/40"
              }`}
            >
              GRID [G]
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title="Switch between Archival Paper & Darkroom Mode"
              className="px-2 py-1 font-mono-meta border border-ink/20 text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span
                className={`inline-block h-1.5 w-1.5 ${
                  theme === "darkroom" ? "bg-accent" : "bg-ink"
                }`}
              />
              <span>{theme === "paper" ? "PAPER" : "DARKROOM"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="font-mono-meta text-ink py-1 px-2 border border-ink/20"
            aria-label="Toggle Paper or Darkroom theme"
          >
            {theme === "paper" ? "DARK" : "PAPER"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="font-mono-meta text-ink py-1 px-2 border border-ink/20"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? "CLOSE [×]" : "MENU [+]"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-canvas rule-t">
          <div className="editorial-container py-6 flex flex-col gap-4">
            <div className="font-mono-meta text-ink-secondary pb-3 rule-b flex justify-between items-center">
              <span>
                {siteConfig.cityCode} {bkkTime} ICT
              </span>
              <button
                type="button"
                onClick={toggleGrid}
                className={`px-2 py-0.5 border ${
                  showGrid ? "border-accent text-accent" : "border-ink/20"
                }`}
              >
                GRID: {showGrid ? "ON" : "OFF"}
              </button>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xl font-normal tracking-tight text-ink py-1 flex items-center justify-between rule-b pb-3"
              >
                <span>{item.label}</span>
                <span className="font-mono-meta text-ink-secondary">→</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
