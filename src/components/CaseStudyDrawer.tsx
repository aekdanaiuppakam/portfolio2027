"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { getNextProject, ProjectItem, projects } from "@/data/projects";
import { MinimalVideoPlayer } from "./MinimalVideoPlayer";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const nextProject = project ? getNextProject(project.slug) : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end p-2.5 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Case study: ${project.title}`}
        >
          {/* Ambient Dim Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A0A0B]/42 backdrop-blur-[6px]"
          />

          {/* Floating Frosted Liquid Glass Case Study Sheet */}
          <motion.div
            initial={{ x: "104%", opacity: 0.6 }}
            animate={{ x: "0%", opacity: 1 }}
            exit={{ x: "104%", opacity: 0.6 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-[1000px] h-full glass-drawer rounded-[26px] text-ink flex flex-col overflow-hidden"
          >
            {/* Floating Translucent Sticky Top Bar */}
            <div className="px-5 sm:px-7 py-3.5 rule-b flex items-center justify-between gap-4 shrink-0 bg-[var(--glass-inset-bg)]">
              <div className="flex items-center gap-2.5 font-mono-meta text-[10.5px] text-ink-secondary min-w-0">
                <span className="text-accent shrink-0">{project.index}</span>
                <span>/</span>
                <span className="text-ink truncate">{project.title}</span>
                <span className="hidden sm:inline shrink-0">
                  · {project.format} · {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/work/${project.slug}`}
                  className="hidden sm:inline-flex glass-inset rounded-full px-3.5 py-1 font-mono-meta text-[10px] text-ink-secondary hover:text-ink transition-colors"
                >
                  Full Page ↗
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  className="glass-pill rounded-full px-3.5 py-1 font-mono-meta text-[10px] text-ink hover:text-accent transition-colors cursor-pointer"
                >
                  Close [ESC]
                </button>
              </div>
            </div>

            {/* Scrollable Case Study Content */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-5 sm:px-8 lg:px-11 py-8 sm:py-10"
            >
              {/* Title Header */}
              <header className="pb-7 rule-b">
                <div className="flex items-center justify-between font-mono-meta text-[10.5px] text-ink-secondary mb-3">
                  <span>{project.category}</span>
                  <span>
                    Case {project.index} of{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="text-[clamp(2.1rem,4.8vw,4.1rem)] leading-[0.98] tracking-[-0.03em] font-medium text-ink">
                  {project.title}
                </h2>
                <p className="pt-2.5 text-base sm:text-lg text-ink-secondary">
                  {project.subtitle}
                </p>
              </header>

              {/* 4-Column Metadata Glass Inset */}
              <div className="mt-6 glass-inset rounded-[18px] p-5 grid grid-cols-2 sm:grid-cols-4 gap-5">
                <div>
                  <span className="font-mono-meta text-[9.5px] text-ink-secondary block mb-1">
                    Client
                  </span>
                  <span className="text-[13.5px] font-medium text-ink">
                    {project.client}
                  </span>
                </div>
                <div>
                  <span className="font-mono-meta text-[9.5px] text-ink-secondary block mb-1">
                    Role
                  </span>
                  <span className="text-[13.5px] font-medium text-ink">
                    {project.role}
                  </span>
                </div>
                <div>
                  <span className="font-mono-meta text-[9.5px] text-ink-secondary block mb-1">
                    Deliverables
                  </span>
                  <span className="text-[13.5px] font-medium text-ink">
                    {project.deliverables}
                  </span>
                </div>
                <div>
                  <span className="font-mono-meta text-[9.5px] text-ink-secondary block mb-1">
                    Year
                  </span>
                  <span className="text-[13.5px] font-medium text-ink tabular-nums">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Editorial Brief */}
              <section className="py-9 space-y-6 rule-b">
                <div>
                  <span className="font-mono-meta text-[10px] text-ink-secondary block mb-2">
                    Overview
                  </span>
                  <p className="text-[17.5px] sm:text-[19px] leading-[1.65] tracking-[-0.01em] text-ink">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                  <div>
                    <span className="font-mono-meta text-[10px] text-ink-secondary block mb-1.5">
                      The Challenge
                    </span>
                    <p className="text-[14.5px] leading-[1.76] text-ink/85">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono-meta text-[10px] text-ink-secondary block mb-1.5">
                      Visual Approach
                    </span>
                    <p className="text-[14.5px] leading-[1.76] text-ink/85">
                      {project.approach}
                    </p>
                  </div>
                </div>
              </section>

              {/* Modular Media Spreads */}
              <section className="pt-9 space-y-10">
                {project.spreads.map((block, idx) => {
                  if (block.type === "full") {
                    return (
                      <figure key={idx} className="space-y-2.5">
                        {block.mediaType === "video" ? (
                          <MinimalVideoPlayer
                            src={block.src}
                            poster={block.poster}
                            aspectClass={block.aspect || "aspect-[16/9]"}
                            autoPlay
                          />
                        ) : (
                          <div
                            className={`w-full rounded-[18px] bg-surface overflow-hidden border border-[var(--rule)] ${
                              block.aspect || "aspect-[16/10]"
                            }`}
                          >
                            <img
                              src={block.src}
                              alt={block.caption}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-1 font-mono-meta text-[10px] text-ink-secondary">
                          <span className="text-ink">{block.figure}</span>
                          <span>{block.caption}</span>
                        </figcaption>
                      </figure>
                    );
                  }

                  if (block.type === "diptych") {
                    return (
                      <div
                        key={idx}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                      >
                        {block.items.map((item) => (
                          <figure key={item.figure} className="space-y-2">
                            <div
                              className={`w-full rounded-[18px] bg-surface overflow-hidden border border-[var(--rule)] ${
                                item.aspect || "aspect-[4/5]"
                              }`}
                            >
                              <img
                                src={item.src}
                                alt={item.caption}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <figcaption className="flex items-baseline justify-between gap-2 px-1 font-mono-meta text-[10px] text-ink-secondary">
                              <span className="text-ink">{item.figure}</span>
                              <span className="text-right">{item.caption}</span>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      className="glass-inset rounded-[22px] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      <div className="md:col-span-5 space-y-2.5">
                        <span className="font-mono-meta text-[10px] text-accent block">
                          {block.figure}
                        </span>
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                          {block.noteTitle}
                        </h3>
                        <p className="text-[14px] leading-[1.74] text-ink-secondary">
                          {block.noteBody}
                        </p>
                      </div>
                      <div className="md:col-span-7">
                        <div
                          className={`w-full rounded-[14px] bg-surface overflow-hidden border border-[var(--rule)] ${
                            block.aspect || "aspect-[16/10]"
                          }`}
                        >
                          <img
                            src={block.src}
                            alt={block.noteTitle}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              {/* Next Project Footer */}
              {nextProject && (
                <div className="mt-12 pt-7 rule-t">
                  <span className="font-mono-meta text-[10px] text-ink-secondary block mb-3">
                    Next Case Study
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group w-full text-left glass-inset rounded-[18px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-accent/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-meta text-[11px] text-ink-secondary group-hover:text-accent transition-colors">
                        {nextProject.index}
                      </span>
                      <span className="text-2xl sm:text-3xl tracking-[-0.025em] font-medium text-ink">
                        {nextProject.title}
                      </span>
                    </div>
                    <span className="glass-pill rounded-full px-4 py-1.5 font-mono-meta text-[10px] text-ink group-hover:text-accent transition-colors">
                      Open Next →
                    </span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
