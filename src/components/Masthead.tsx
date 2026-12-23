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
          hour12: false,
        }).format(now);
        setBkkTime(formatted);
      } catch {
        setBkkTime("15:30");
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    {
      label: `Works [${String(projects.length).padStart(2, "0")}]`,
      href: "/#works",
    },
    { label: "Desk", href: "/#archive" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/88 backdrop-blur-xl rule-b">
      <div className="editorial-container h-16 flex items-center justify-between gap-4">
        {/* Left: Studio / Designer Name */}
        <Link
          href="/#works"
          className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.08em] uppercase text-ink hover:text-accent transition-colors shrink-0 min-h-[44px]"
        >
          <span>{siteConfig.name}</span>
          <span
            className="hidden sm:inline-block h-2 w-2 rounded-full bg-accent"
            aria-hidden="true"
          />
        </Link>

        {/* Center: Archival Live Metadata */}
        <div className="hidden xl:flex items-center gap-4 font-mono-meta text-[11px] text-ink-secondary">
          <span>
            {siteConfig.cityCode} {bkkTime} ICT
          </span>
          <span className="opacity-45">/</span>
          <span>{siteConfig.edition}</span>
        </div>

        {/* Right: Minimal Navigation + Studio Controls */}
        <div className="hidden md:flex items-center gap-5">
          <nav className="flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link font-mono-meta text-[11.5px] text-ink hover:text-accent transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="h-4 w-[1px] bg-[var(--rule-strong)]" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleGrid}
              aria-pressed={showGrid}
              title="Toggle 12-Column Swiss Print Grid (Shortcut: G)"
              className={`min-h-[36px] px-3 py-1 rounded-full font-mono-meta text-[11px] border transition-colors cursor-pointer ${
                showGrid
                  ? "border-accent bg-accent text-[#FAF9F6]"
                  : "border-[var(--rule-strong)] text-ink-secondary hover:text-ink"
              }`}
            >
              Grid [G]
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title="Switch Light Glass / Dark Glass"
              className="min-h-[36px] px-3 py-1 rounded-full font-mono-meta text-[11px] border border-[var(--rule-strong)] text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  theme === "darkroom" ? "bg-accent" : "bg-ink"
                }`}
              />
              <span>{theme === "paper" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>

        {/* Mobile Controls (>= 44px touch targets) */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="min-h-[44px] px-3.5 py-2 rounded-full glass-inset font-mono-meta text-[11px] text-ink cursor-pointer"
            aria-label="Toggle Light or Dark theme"
          >
            {theme === "paper" ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="min-h-[44px] px-3.5 py-2 rounded-full glass-inset font-mono-meta text-[11px] text-ink cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="masthead-mobile-nav"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="masthead-mobile-nav"
          className="md:hidden bg-canvas/96 backdrop-blur-xl rule-t"
        >
          <div className="editorial-container py-5 flex flex-col gap-2">
            <div className="font-mono-meta text-[11px] text-ink-secondary pb-3 rule-b flex justify-between items-center">
              <span>
                {siteConfig.cityCode} {bkkTime} ICT
              </span>
              <button
                type="button"
                onClick={toggleGrid}
                aria-pressed={showGrid}
                className={`min-h-[38px] px-3 rounded-full border cursor-pointer ${
                  showGrid
                    ? "border-accent bg-accent text-[#FAF9F6]"
                    : "border-[var(--rule-strong)] text-ink"
                }`}
              >
                Grid: {showGrid ? "ON" : "OFF"}
              </button>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[48px] text-[18px] font-medium tracking-tight text-ink flex items-center justify-between rule-b"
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
