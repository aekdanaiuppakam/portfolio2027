"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectItem, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { DossierSidebar } from "./DossierSidebar";
import { WorksStage } from "./WorksStage";
import { ArchiveSheet } from "./ArchiveSheet";
import { ProfileResumeTab } from "./ProfileResumeTab";
import { ContactTab } from "./ContactTab";
import { CaseStudyDrawer } from "./CaseStudyDrawer";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type VCardTabId = "works" | "desk" | "profile" | "contact";

const TABS: { id: VCardTabId; label: string; badge?: string }[] = [
  {
    id: "works",
    label: "Works",
    badge: String(projects.length).padStart(2, "0"),
  },
  { id: "desk", label: "Proof Desk" },
  { id: "profile", label: "Profile & CV" },
  { id: "contact", label: "Contact" },
];

export function VCardShell() {
  const [activeTab, setActiveTab] = useState<VCardTabId>("works");
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );

  const switchTab = (tab: VCardTabId) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Keyboard shortcuts [1]–[4]
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || activeCaseStudy) return;

      if (e.key === "1") switchTab("works");
      if (e.key === "2") switchTab("desk");
      if (e.key === "3") switchTab("profile");
      if (e.key === "4") switchTab("contact");
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeCaseStudy]);

  return (
    <div className="min-h-screen max-w-[1540px] mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-5 lg:gap-7">
      {/* Left Persistent Floating Liquid Glass Sidebar */}
      <DossierSidebar onQuickContact={() => switchTab("contact")} />

      {/* Right Main Editorial Stage */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Floating Liquid Glass Tab Dock */}
        <header className="sticky top-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
          <nav
            role="tablist"
            aria-label="Portfolio sections"
            className="pointer-events-auto glass-pill rounded-full p-1.5 flex items-center gap-0.5 overflow-x-auto no-scrollbar max-w-full"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => switchTab(tab.id)}
                  className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? "text-[var(--glass-active-ink)]"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="liquid-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--glass-active-bg)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`font-mono-meta text-[10px] ${
                          isActive
                            ? "text-[var(--glass-active-ink)]/70"
                            : "text-ink-secondary/80"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Subtle Floating Edition Capsule (Desktop) */}
          <div className="hidden xl:flex pointer-events-auto glass-badge rounded-full px-3.5 py-2 items-center gap-2 font-mono-meta text-[10px] text-ink-secondary shrink-0">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            <span>KEYS 1–4</span>
            <span className="opacity-35">/</span>
            <span>{siteConfig.edition}</span>
          </div>
        </header>

        {/* Active Tab Stage Content */}
        <main className="flex-1 pt-6 sm:pt-7 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              {activeTab === "works" && (
                <WorksStage onSelectProject={setActiveCaseStudy} />
              )}
              {activeTab === "desk" && <ArchiveSheet embedded />}
              {activeTab === "profile" && <ProfileResumeTab />}
              {activeTab === "contact" && <ContactTab />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Minimal Footer Strip */}
        <footer className="pt-5 pb-2 rule-t flex flex-wrap items-center justify-between gap-3 text-[12px] text-ink-secondary">
          <span>
            © 2026 {siteConfig.name} — Graphic Design Monograph
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono-meta text-[10px]">
              PLUS JAKARTA · INSTRUMENT SERIF · IBM PLEX THAI
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="glass-badge rounded-full px-3 py-1 font-mono-meta text-[10px] text-ink hover:text-accent transition-colors cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </footer>
      </div>

      {/* Floating Frosted Case Study Drawer */}
      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onSelectProject={setActiveCaseStudy}
      />
    </div>
  );
}
