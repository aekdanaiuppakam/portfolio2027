"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectItem, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useStudio } from "./StudioProvider";
import { DossierSidebar } from "./DossierSidebar";
import { WorksStage } from "./WorksStage";
import { ArchiveSheet } from "./ArchiveSheet";
import { ProfileResumeTab } from "./ProfileResumeTab";
import { ContactTab } from "./ContactTab";
import { CaseStudyDrawer } from "./CaseStudyDrawer";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type VCardTabId = "works" | "desk" | "profile" | "contact";

const TABS: {
  id: VCardTabId;
  hash: string;
  label: string;
  badge?: string;
}[] = [
  {
    id: "works",
    hash: "#works",
    label: "Works",
    badge: String(projects.length).padStart(2, "0"),
  },
  { id: "desk", hash: "#archive", label: "Proof Desk" },
  { id: "profile", hash: "#about", label: "Profile & CV" },
  { id: "contact", hash: "#contact", label: "Contact" },
];

export function resolveTabFromHash(rawHash: string): VCardTabId {
  const normalized = rawHash.replace(/^#/, "").trim().toLowerCase();
  if (normalized === "archive" || normalized === "desk") return "desk";
  if (normalized === "about" || normalized === "profile" || normalized === "cv") {
    return "profile";
  }
  if (normalized === "contact") return "contact";
  return "works";
}

function getHashForTab(tab: VCardTabId): string {
  return TABS.find((t) => t.id === tab)?.hash ?? "#works";
}

export function VCardShell() {
  const [activeTab, setActiveTab] = useState<VCardTabId>("works");
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );
  const { reducedMotion } = useStudio();

  const scrollToStageTop = useCallback(() => {
    if (typeof window === "undefined") return;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [reducedMotion]);

  const switchTab = useCallback(
    (tab: VCardTabId, options?: { syncHistory?: boolean }) => {
      const shouldSyncHistory = options?.syncHistory ?? true;
      setActiveTab(tab);
      setActiveCaseStudy(null);

      if (shouldSyncHistory && typeof window !== "undefined") {
        const nextHash = getHashForTab(tab);
        if (window.location.hash !== nextHash) {
          window.history.pushState({ tab }, "", `${window.location.pathname}${nextHash}`);
        }
      }

      scrollToStageTop();
    },
    [scrollToStageTop]
  );

  // Sync tab on initial load (direct link / reload / navigation from /work/[slug]) and Back/Forward
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncFromLocation = () => {
      const resolved = resolveTabFromHash(window.location.hash);
      setActiveTab(resolved);
      setActiveCaseStudy(null);
      // Ensure the sticky dock isn't bypassed by default anchor jumping
      if (window.location.hash) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, behavior: "auto" });
        });
      }
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);

    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  // Keyboard shortcuts [1]–[4]
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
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
  }, [activeCaseStudy, switchTab]);

  return (
    <div className="min-h-screen max-w-[1540px] mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-4 sm:gap-5 lg:gap-7">
      {/* Left Persistent Floating Liquid Glass Sidebar */}
      <DossierSidebar onQuickContact={() => switchTab("contact")} />

      {/* Right Main Editorial Stage */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Floating Liquid Glass Tab Dock */}
        <header className="sticky top-3 sm:top-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
          <nav
            role="tablist"
            aria-label="Portfolio sections"
            className="pointer-events-auto glass-pill rounded-full p-1 sm:p-1.5 flex items-center gap-0.5 overflow-x-auto no-scrollbar max-w-full"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => switchTab(tab.id)}
                  className={`relative min-h-[40px] sm:min-h-[36px] px-3 sm:px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? "text-[var(--glass-active-ink)]"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="liquid-tab-pill"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 34,
                            }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--glass-active-bg)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span
                        className={`font-mono-meta text-[10.5px] ${
                          isActive
                            ? "text-[var(--glass-active-ink)]/75"
                            : "text-ink-secondary"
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
          <div className="hidden xl:flex pointer-events-auto glass-badge rounded-full px-3.5 py-2 items-center gap-2 font-mono-meta text-[11px] text-ink-secondary shrink-0">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            <span>KEYS 1–4</span>
            <span className="opacity-45">/</span>
            <span>{siteConfig.edition}</span>
          </div>
        </header>

        {/* Active Tab Stage Content */}
        <main className="flex-1 pt-5 sm:pt-7 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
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
        <footer className="pt-5 pb-2 rule-t flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-ink-secondary">
          <span>
            © 2026 {siteConfig.name} — Graphic Design Monograph
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline font-mono-meta text-[11px]">
              PLUS JAKARTA · INSTRUMENT SERIF · IBM PLEX THAI
            </span>
            <button
              type="button"
              onClick={scrollToStageTop}
              className="glass-badge rounded-full min-h-[38px] sm:min-h-[32px] px-3.5 py-1 font-mono-meta text-[11px] text-ink hover:text-accent transition-colors cursor-pointer"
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
