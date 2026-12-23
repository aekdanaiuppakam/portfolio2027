"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, ProjectCategory, ProjectItem } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useStudio } from "./StudioProvider";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FilterOption = "All" | ProjectCategory;
type ViewMode = "gallery" | "index";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Identity",
  "Print & Poster",
  "Motion & Video",
];

// Tuned asymmetric 12-column magazine spans for the right stage
const STAGE_PLACEMENTS: Record<string, string> = {
  "kronos-monograph": "md:col-span-7",
  "form-and-silence": "md:col-span-5 md:mt-8",
  "kohi-roastery": "md:col-span-5",
  "kinetic-pulse-026": "md:col-span-7 md:mt-10",
  "sora-ceramics": "md:col-span-12",
  "tempo-audiovisual": "md:col-span-8 md:col-start-3",
};

function StageProjectCard({
  project,
  isFiltered,
  filteredIndex,
  reducedMotion,
  onSelect,
}: {
  project: ProjectItem;
  isFiltered: boolean;
  filteredIndex: number;
  reducedMotion: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    if (!reducedMotion && project.previewVideo && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (project.previewVideo && videoRef.current) {
      videoRef.current.pause();
    }
  };

  const placementClass = isFiltered
    ? filteredIndex % 2 === 0
      ? "md:col-span-6"
      : "md:col-span-6 md:mt-8"
    : STAGE_PLACEMENTS[project.slug] || "md:col-span-6";

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: EDITORIAL_EASE }}
      className={`${placementClass} group`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a
        href={`/work/${project.slug}`}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
          e.preventDefault();
          onSelect(project);
        }}
        data-cursor={project.format === "VID" ? "WATCH FILM ▶" : "OPEN CASE →"}
        className="block rounded-[18px]"
      >
        {/* Clean Squircle Artwork Frame */}
        <div className={`media-frame w-full ${project.aspectClass}`}>
          <img
            src={project.coverImage}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />

          {project.previewVideo && (
            <video
              ref={videoRef}
              src={project.previewVideo}
              poster={project.coverImage}
              muted
              loop
              playsInline
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                hovered && !reducedMotion ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Frosted Glass Video Pill Badge */}
          {project.format === "VID" && (
            <div className="absolute top-3 left-3 glass-badge rounded-full px-3 py-1 font-mono-meta text-[11px] text-ink flex items-center gap-1.5">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full transition-colors ${
                  hovered && !reducedMotion ? "bg-accent" : "bg-ink"
                }`}
              />
              <span>
                {hovered && !reducedMotion
                  ? "Playing"
                  : project.duration || "00:08"}{" "}
                · Video
              </span>
            </div>
          )}
        </div>

        {/* Clean Typographic Caption Below Artwork */}
        <div className="pt-3.5 px-0.5 flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span className="font-mono-meta text-[11.5px] text-ink-secondary group-hover:text-accent transition-colors shrink-0">
              {project.index}
            </span>
            <h3 className="text-[17.5px] sm:text-[19px] font-medium tracking-[-0.018em] text-ink truncate">
              {project.title}
            </h3>
          </div>
          <span className="font-mono-meta text-[11.5px] text-ink-secondary shrink-0">
            {project.year}
          </span>
        </div>

        <div className="pt-1 px-0.5 flex items-center justify-between gap-3 text-[13.5px] text-ink-secondary">
          <span className="truncate">{project.subtitle}</span>
          <span className="shrink-0 font-mono-meta text-[11px] text-ink/85 group-hover:text-accent transition-colors">
            {project.format} →
          </span>
        </div>
      </a>
    </motion.article>
  );
}

interface WorksStageProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksStage({ onSelectProject }: WorksStageProps) {
  const { reducedMotion } = useStudio();
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // Compact Ambient Showreel (respects prefers-reduced-motion)
  const reelRef = useRef<HTMLVideoElement | null>(null);
  const [reelPlaying, setReelPlaying] = useState(true);
  const [reelReady, setReelReady] = useState(false);

  useEffect(() => {
    const el = reelRef.current;
    if (!el) return;
    if (reducedMotion) {
      el.pause();
      setReelPlaying(false);
    } else {
      el.play()
        .then(() => setReelPlaying(true))
        .catch(() => {});
    }
  }, [reducedMotion]);

  const toggleReel = () => {
    const el = reelRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setReelPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setReelPlaying(false);
    }
  };

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const countFor = (filter: FilterOption) =>
    filter === "All"
      ? projects.length
      : projects.filter((p) => p.category === filter).length;

  useEffect(() => {
    if (viewMode !== "index") setHoveredProject(null);
  }, [viewMode]);

  return (
    <div className="space-y-7">
      {/* Compact Editorial Opening Strip */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-center">
        <div className="xl:col-span-7 space-y-2.5">
          <span className="font-mono-meta text-[11.5px] text-ink-secondary block">
            Selected Monograph · 2025–2026
          </span>
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[0.98] tracking-[-0.032em] font-medium text-ink">
            Graphic{" "}
            <em className="font-display-serif italic font-normal tracking-[-0.01em]">
              Systems,
            </em>{" "}
            Print{" "}
            <em className="font-display-serif italic font-normal tracking-[-0.01em]">
              Objects
            </em>{" "}
            &amp; Motion.
          </h2>
        </div>

        {/* Sleek Accessible Glass-Badged Mini Showreel Button */}
        <div className="xl:col-span-5">
          <button
            type="button"
            onClick={toggleReel}
            aria-pressed={reelPlaying}
            aria-label={reelPlaying ? "Pause studio showreel" : "Play studio showreel"}
            data-cursor={reelPlaying ? "PAUSE REEL ❚❚" : "PLAY REEL ▶"}
            className="relative block aspect-[16/8.2] w-full rounded-[18px] bg-surface overflow-hidden cursor-pointer border border-[var(--rule)] text-left"
          >
            <img
              src={siteConfig.hero.featuredImage}
              alt="Studio specimens reel"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                reelReady && reelPlaying ? "opacity-0" : "opacity-100"
              }`}
            />
            <video
              ref={reelRef}
              src={siteConfig.hero.featuredVideo}
              poster={siteConfig.hero.featuredImage}
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              onCanPlay={() => setReelReady(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                reelReady && reelPlaying ? "opacity-100" : "opacity-0"
              }`}
            />

            <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
              <span className="glass-badge rounded-full px-3 py-1 font-mono-meta text-[10.5px] text-ink">
                FIG. 00 · Studio Reel
              </span>
              <span className="glass-badge rounded-full px-3 py-1 font-mono-meta text-[10.5px] text-ink flex items-center gap-1.5">
                <span
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    reelPlaying ? "bg-accent" : "bg-ink-secondary"
                  }`}
                />
                <span>{reelPlaying ? "Playing" : "Paused"}</span>
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Unified Glass Filter & View Mode Bar (Touch-Friendly Heights) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 rule-b">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[44px] lg:min-h-[36px] px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                    : "glass-inset text-ink-secondary hover:text-ink"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`font-mono-meta text-[10.5px] ${
                    isActive
                      ? "text-[var(--glass-active-ink)]/75"
                      : "text-ink-secondary"
                  }`}
                >
                  {String(countFor(filter)).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Liquid Segmented View Toggle */}
        <div className="glass-inset rounded-full p-1 flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setViewMode("gallery")}
            aria-pressed={viewMode === "gallery"}
            className={`min-h-[44px] lg:min-h-[34px] px-3.5 py-1 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              viewMode === "gallery"
                ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => setViewMode("index")}
            aria-pressed={viewMode === "index"}
            className={`min-h-[44px] lg:min-h-[34px] px-3.5 py-1 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
              viewMode === "index"
                ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            Index
          </button>
        </div>
      </div>

      {/* Gallery or Index List */}
      <AnimatePresence mode="wait">
        {viewMode === "gallery" ? (
          <motion.div
            key={`gallery-${activeFilter}`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 items-start"
          >
            {filteredProjects.map((project, idx) => (
              <StageProjectCard
                key={project.slug}
                project={project}
                isFiltered={activeFilter !== "All"}
                filteredIndex={idx}
                reducedMotion={reducedMotion}
                onSelect={onSelectProject}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`index-${activeFilter}`}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setHoveredProject(null)}
            className="glass-panel rounded-[22px] p-3 sm:p-5 relative"
          >
            <div className="hidden sm:grid grid-cols-12 gap-4 px-3 pb-3 rule-b font-mono-meta text-[11px] text-ink-secondary">
              <span className="col-span-1">NO.</span>
              <span className="col-span-5">PROJECT</span>
              <span className="col-span-3">DISCIPLINE</span>
              <span className="col-span-1">TYPE</span>
              <span className="col-span-2 text-right">YEAR</span>
            </div>

            <div className="divide-y divide-[var(--rule)]">
              {filteredProjects.map((project) => {
                const isDimmed =
                  hoveredProject !== null &&
                  hoveredProject.slug !== project.slug;
                return (
                  <a
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)
                        return;
                      e.preventDefault();
                      onSelectProject(project);
                    }}
                    onMouseEnter={() => setHoveredProject(project)}
                    onFocus={() => setHoveredProject(project)}
                    onBlur={() => setHoveredProject(null)}
                    className={`group grid grid-cols-12 gap-3 sm:gap-4 px-3 py-4 min-h-[56px] items-center transition-all duration-300 rounded-[12px] hover:bg-[var(--glass-inset-bg)] ${
                      isDimmed ? "opacity-45" : "opacity-100"
                    }`}
                  >
                    <span className="col-span-2 sm:col-span-1 font-mono-meta text-[11.5px] text-ink-secondary group-hover:text-accent transition-colors">
                      {project.index}
                    </span>

                    <div className="col-span-10 sm:col-span-5 flex flex-col">
                      <span className="text-[17.5px] sm:text-[19px] font-medium tracking-[-0.02em] text-ink group-hover:translate-x-1 transition-transform duration-300">
                        {project.title}
                      </span>
                      <span className="text-[13px] text-ink-secondary sm:hidden mt-0.5">
                        {project.disciplines.join(" · ")}
                      </span>
                    </div>

                    <span className="hidden sm:block sm:col-span-3 text-[13.5px] text-ink-secondary truncate">
                      {project.disciplines.join(" / ")}
                    </span>

                    <span className="hidden sm:block sm:col-span-1 font-mono-meta text-[11px] text-ink-secondary">
                      {project.format}
                    </span>

                    <span className="hidden sm:flex sm:col-span-2 justify-end items-center gap-2 font-mono-meta text-[11.5px] text-ink-secondary group-hover:text-ink">
                      <span>{project.year}</span>
                      <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>

            {/* Floating Frosted Glass Preview Plate */}
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  key={hoveredProject.slug}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
                  style={{
                    left: Math.min(
                      cursorPos.x + 28,
                      typeof window !== "undefined"
                        ? window.innerWidth - 380
                        : cursorPos.x
                    ),
                    top: Math.max(cursorPos.y - 135, 74),
                  }}
                  className="hidden lg:block fixed z-40 pointer-events-none w-[340px] glass-panel rounded-[20px] p-2"
                >
                  <div className="aspect-[16/10] w-full rounded-[14px] bg-surface overflow-hidden">
                    {hoveredProject.previewVideo && !reducedMotion ? (
                      <video
                        src={hoveredProject.previewVideo}
                        poster={hoveredProject.coverImage}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={hoveredProject.coverImage}
                        alt={hoveredProject.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="pt-2 px-1.5 flex items-center justify-between font-mono-meta text-[11px] text-ink-secondary">
                    <span className="text-accent">
                      FIG. {hoveredProject.index} · {hoveredProject.client}
                    </span>
                    <span>{hoveredProject.format}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
