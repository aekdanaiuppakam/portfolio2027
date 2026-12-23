"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { useStudio } from "./StudioProvider";

interface DossierSidebarProps {
  onQuickContact?: () => void;
}

export function DossierSidebar({ onQuickContact }: DossierSidebarProps) {
  const [bkkTime, setBkkTime] = useState<string>("--:--");
  const [copied, setCopied] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  return (
    <aside
      aria-label="Designer Dossier"
      className="w-full lg:w-[318px] xl:w-[342px] shrink-0 lg:sticky lg:top-5 lg:h-[calc(100vh-40px)] z-30"
    >
      <div className="glass-panel rounded-[26px] h-full flex flex-col justify-between overflow-hidden">
        {/* Main Airy Identity & Info Body */}
        <div className="p-5 sm:p-6 flex flex-col gap-5 lg:overflow-y-auto no-scrollbar">
          {/* Top Identity Header */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Sculptural Squircle Emblem */}
              <div className="relative w-14 h-14 rounded-[16px] overflow-hidden border border-[var(--rule)] bg-surface shrink-0">
                <img
                  src={siteConfig.sidebar.portraitImage}
                  alt={siteConfig.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-[17.5px] font-semibold tracking-[-0.01em] text-ink leading-tight truncate">
                    {siteConfig.name}
                  </h1>
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-accent shrink-0"
                    title={siteConfig.availability.shortStatus}
                  />
                </div>
                <p className="mt-0.5 text-[13px] text-ink-secondary truncate">
                  {siteConfig.role}
                </p>
                <div className="mt-1 inline-flex items-center gap-1.5 font-mono-meta text-[11px] text-ink-secondary whitespace-nowrap">
                  <span>
                    {siteConfig.cityCode} {bkkTime}
                  </span>
                  <span className="opacity-45">·</span>
                  <span>{siteConfig.edition}</span>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Show/Hide Details Pill (>=44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              className="lg:hidden shrink-0 min-h-[44px] px-4 py-2 rounded-full glass-inset font-mono-meta text-[11px] text-ink cursor-pointer"
              aria-expanded={mobileExpanded}
              aria-controls="dossier-details"
            >
              {mobileExpanded ? "Hide" : "Info"}
            </button>
          </div>

          {/* Collapsible Body on Mobile/Tablet, Always Open on Desktop */}
          <div
            id="dossier-details"
            className={`${
              mobileExpanded ? "flex" : "hidden lg:flex"
            } flex-col gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-[var(--rule)]`}
          >
            {/* Calm, Readable Thai Bio */}
            <p className="text-[14.5px] leading-[1.78] text-ink/92 font-normal">
              {siteConfig.sidebar.shortBio}
            </p>

            {/* Unified Glass Inset Dossier Card */}
            <div className="glass-inset rounded-[18px] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2.5 rule-b">
                <span className="text-[12px] font-medium text-ink-secondary">
                  Status
                </span>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {siteConfig.availability.shortStatus}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pb-2.5 rule-b">
                <span className="text-[12px] font-medium text-ink-secondary">
                  Focus
                </span>
                <span className="text-[13px] text-ink">
                  {siteConfig.sidebar.focusSummary}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium text-ink-secondary">
                    Email
                  </span>
                  <span
                    className={`font-mono-meta text-[10.5px] ${
                      copied ? "text-accent" : "text-ink-secondary"
                    }`}
                  >
                    {copied ? "Copied ✓" : "Tap to copy"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor={copied ? "COPIED ✓" : "COPY EMAIL"}
                  className="w-full min-h-[44px] lg:min-h-[36px] text-left text-[13.5px] font-medium text-ink hover:text-accent transition-colors cursor-pointer truncate"
                >
                  {siteConfig.contact.email}
                </button>
              </div>
            </div>

            {/* Social Capsules + Primary CTA */}
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {siteConfig.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    title={social.label}
                    aria-label={social.label}
                    className="min-h-[44px] flex items-center justify-center rounded-[12px] glass-inset font-mono-meta text-[11px] text-ink hover:bg-[var(--glass-active-bg)] hover:text-[var(--glass-active-ink)] transition-colors"
                  >
                    {social.short}
                  </a>
                ))}
              </div>

              {onQuickContact && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileExpanded(false);
                    onQuickContact();
                  }}
                  data-cursor="START PROJECT →"
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-[14px] bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)] text-[13.5px] font-medium flex items-center justify-between hover:bg-accent hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Translucent Studio Controls Bar */}
        <div className="px-4 py-3 rule-t flex items-center gap-2 bg-[var(--glass-inset-bg)]">
          <button
            type="button"
            onClick={toggleGrid}
            title="Toggle 12-Column Swiss Print Grid (Shortcut: G)"
            aria-pressed={showGrid}
            className={`flex-1 min-h-[44px] sm:min-h-[38px] py-1.5 px-2.5 rounded-[11px] font-mono-meta text-[11px] text-center transition-colors cursor-pointer border ${
              showGrid
                ? "border-accent bg-accent text-[#FAF9F6]"
                : "border-[var(--rule)] text-ink-secondary hover:text-ink hover:border-[var(--rule-strong)]"
            }`}
          >
            Grid [G]
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title="Switch Light Glass / Dark Glass"
            aria-label={`Switch theme (current: ${theme === "paper" ? "Light" : "Dark"})`}
            className="flex-1 min-h-[44px] sm:min-h-[38px] py-1.5 px-2.5 rounded-[11px] border border-[var(--rule)] hover:border-accent font-mono-meta text-[11px] text-ink transition-colors cursor-pointer flex items-center justify-center gap-1.5"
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
    </aside>
  );
}
