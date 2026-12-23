"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { archiveEntries, ArchiveEntry } from "@/data/archive";
import { MinimalVideoPlayer } from "./MinimalVideoPlayer";
import { useStudio } from "./StudioProvider";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface DeskSlot {
  left: string;
  top: string;
  rotate: number;
  width: string;
}

const SCATTER_SLOTS: DeskSlot[] = [
  { left: "3%", top: "7%", rotate: -2.4, width: "26%" },
  { left: "31%", top: "4%", rotate: 1.8, width: "21%" },
  { left: "54%", top: "8%", rotate: -1.6, width: "22%" },
  { left: "75%", top: "14%", rotate: 2.6, width: "22%" },
  { left: "16%", top: "46%", rotate: 1.9, width: "21%" },
  { left: "48%", top: "44%", rotate: -2.1, width: "25%" },
];

export function ArchiveSheet({ embedded = false }: { embedded?: boolean }) {
  const { reducedMotion } = useStudio();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [deskMode, setDeskMode] = useState<"desk" | "grid">("desk");
  const [zOrders, setZOrders] = useState<number[]>(() =>
    archiveEntries.map((_, i) => i + 1)
  );
  const [resetSeed, setResetSeed] = useState(0);
  const topZRef = useRef(archiveEntries.length + 1);
  const deskRef = useRef<HTMLDivElement | null>(null);
  const dragMovedRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const selectedItem: ArchiveEntry | null =
    selectedIndex !== null ? archiveEntries[selectedIndex] : null;

  const bringToFront = (idx: number) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZOrders((prev) => prev.map((z, i) => (i === idx ? nextZ : z)));
  };

  const handleScatterReset = () => {
    setDeskMode("desk");
    setResetSeed((s) => s + 1);
    topZRef.current = archiveEntries.length + 1;
    setZOrders(archiveEntries.map((_, i) => i + 1));
  };

  const handlePrev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null
        ? null
        : (idx - 1 + archiveEntries.length) % archiveEntries.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % archiveEntries.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevFocused = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      prevFocused?.focus?.();
    };
  }, [selectedIndex, handlePrev, handleNext]);

  const content = (
    <div className="space-y-6">
      {/* Header + Liquid Segmented Desk Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono-meta text-[11.5px] text-ink-secondary block mb-1.5">
            Studio Proof Desk · Visual Archive
          </span>
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.028em] font-medium text-ink">
            Tactile{" "}
            <em className="font-display-serif italic font-normal">
              Proof Table
            </em>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hidden xl:inline text-[13px] text-ink-secondary mr-1">
            {deskMode === "desk"
              ? "Drag prints freely · Tap to inspect"
              : "Aligned contact sheet"}
          </span>

          {/* Scatter / Tidy Toggle on Desktop (lg+); Mobile & Tablet default cleanly to touch-friendly Contact Sheet */}
          <div className="hidden lg:flex items-center gap-0.5 glass-inset rounded-full p-1">
            <button
              type="button"
              onClick={handleScatterReset}
              aria-pressed={deskMode === "desk"}
              className={`min-h-[34px] px-3.5 py-1 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                deskMode === "desk"
                  ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              Scatter Desk
            </button>
            <button
              type="button"
              onClick={() => setDeskMode("grid")}
              aria-pressed={deskMode === "grid"}
              className={`min-h-[34px] px-3.5 py-1 rounded-full text-[12.5px] font-medium transition-colors cursor-pointer ${
                deskMode === "grid"
                  ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              Tidy Grid
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP FROSTED STUDIO PROOF LIGHT-TABLE (lg+) */}
      {deskMode === "desk" && (
        <div className="hidden lg:block">
          <div
            ref={deskRef}
            className="proof-desk-surface rounded-[24px] relative w-full h-[590px] xl:h-[640px] overflow-hidden select-none"
          >
            <div className="absolute top-3.5 left-4 font-mono-meta text-[11px] text-ink-secondary pointer-events-none">
              Proof Table 01 · Scale 1:1
            </div>
            <div className="absolute top-3.5 right-4 font-mono-meta text-[11px] text-ink-secondary pointer-events-none">
              {String(archiveEntries.length).padStart(2, "0")} Specimens
            </div>
            <div className="absolute bottom-3.5 left-4 font-mono-meta text-[11px] text-ink-secondary pointer-events-none">
              ⊕ Registration Light-Table
            </div>
            <div className="absolute bottom-3.5 right-4 font-mono-meta text-[11px] text-ink-secondary pointer-events-none">
              Drag to Arrange · Click to Inspect
            </div>

            {archiveEntries.map((item, idx) => {
              const slot = SCATTER_SLOTS[idx % SCATTER_SLOTS.length];
              return (
                <motion.div
                  key={`${item.id}-${resetSeed}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${item.code} ${item.title}`}
                  drag
                  dragConstraints={deskRef}
                  dragElastic={0.08}
                  dragMomentum={false}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, scale: 0.94, rotate: slot.rotate }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: reducedMotion ? 0 : slot.rotate,
                  }}
                  whileDrag={
                    reducedMotion
                      ? undefined
                      : { scale: 1.045, rotate: 0, cursor: "grabbing" }
                  }
                  whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.45,
                    ease: EDITORIAL_EASE,
                  }}
                  onPointerDown={() => {
                    dragMovedRef.current = false;
                    bringToFront(idx);
                  }}
                  onDragStart={() => {
                    dragMovedRef.current = true;
                    bringToFront(idx);
                  }}
                  onClick={() => {
                    if (!dragMovedRef.current) {
                      setSelectedIndex(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIndex(idx);
                    }
                  }}
                  style={{
                    left: slot.left,
                    top: slot.top,
                    width: slot.width,
                    zIndex: zOrders[idx],
                  }}
                  data-cursor="DRAG / INSPECT"
                  className="absolute glass-panel rounded-[16px] p-2.5 cursor-grab active:cursor-grabbing group transition-colors hover:border-accent/60"
                >
                  <div className="flex items-center justify-between pb-2 px-0.5 font-mono-meta text-[10.5px] text-ink-secondary">
                    <span className="group-hover:text-accent transition-colors">
                      {item.code}
                    </span>
                    <span className="hidden xl:inline">
                      {item.mediaType === "video" ? "VID ▶" : item.dimensions}
                    </span>
                  </div>

                  <div
                    className={`w-full rounded-[10px] bg-surface overflow-hidden ${item.aspectClass}`}
                  >
                    <img
                      src={
                        item.mediaType === "video"
                          ? item.poster || item.src
                          : item.src
                      }
                      alt={item.title}
                      draggable={false}
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>

                  <div className="pt-2 px-0.5 flex items-baseline justify-between gap-2">
                    <span className="text-[12.5px] font-medium text-ink truncate">
                      {item.title}
                    </span>
                    <span className="font-mono-meta text-[10.5px] text-ink-secondary shrink-0">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* TIDY CONTACT SHEET GRID (Always shown on Mobile/Tablet <lg, or Desktop when Tidy Grid active) */}
      <div className={deskMode === "desk" ? "lg:hidden" : "block"}>
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.35, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 gap-4"
        >
          {archiveEntries.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor="INSPECT"
              className="group text-left p-3 sm:p-3.5 glass-panel rounded-[20px] hover:border-accent/50 transition-colors cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between px-0.5 font-mono-meta text-[11px] text-ink-secondary">
                <span className="group-hover:text-accent transition-colors">
                  {item.code}
                </span>
                <span>{item.mediaType === "video" ? "VID" : "IMG"}</span>
              </div>

              <div className={`media-frame w-full !rounded-[12px] ${item.aspectClass}`}>
                <img
                  src={
                    item.mediaType === "video"
                      ? item.poster || item.src
                      : item.src
                  }
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {item.mediaType === "video" && (
                  <span className="absolute bottom-2 right-2 glass-badge rounded-full px-2.5 py-0.5 font-mono-meta text-[10px] text-ink">
                    ▶
                  </span>
                )}
              </div>

              <div className="px-0.5 space-y-0.5">
                <p className="text-[13.5px] font-medium text-ink truncate">
                  {item.title}
                </p>
                <p className="font-mono-meta text-[10.5px] text-ink-secondary truncate">
                  {item.category} · {item.year}
                </p>
              </div>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Minimalist Fullscreen Frosted Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-[#0A0A0B]/90 backdrop-blur-2xl text-[#FAF9F6] flex flex-col justify-between p-4 sm:p-6 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="rounded-full bg-white/12 backdrop-blur-xl border border-white/15 px-4 py-2 flex items-center gap-3 font-mono-meta text-[11px] min-w-0">
                <span className="text-accent shrink-0">{selectedItem.code}</span>
                <span className="truncate">{selectedItem.title}</span>
                <span className="hidden sm:inline text-white/65 shrink-0">
                  {selectedItem.dimensions}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="shrink-0 min-h-[44px] rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-xl border border-white/20 px-4 py-2 font-mono-meta text-[11px] cursor-pointer transition-colors"
              >
                Close [ESC]
              </button>
            </div>

            <div
              className="flex-1 flex items-center justify-center py-5 min-h-0"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedIndex(null);
              }}
            >
              <motion.div
                key={selectedItem.id}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
                className="w-full max-w-4xl max-h-full flex flex-col items-center justify-center"
              >
                {selectedItem.mediaType === "video" ? (
                  <MinimalVideoPlayer
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    aspectClass="aspect-[16/9]"
                    autoPlay={!reducedMotion}
                    darkChrome
                  />
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="max-h-[70vh] w-auto max-w-full rounded-[18px] object-contain border border-white/15 shadow-2xl"
                  />
                )}
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-meta text-[11px] text-white/75">
                {selectedItem.category} · {selectedItem.year}
              </span>
              <div className="rounded-full bg-white/12 backdrop-blur-xl border border-white/15 p-1 flex items-center gap-2 font-mono-meta text-[11px]">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="min-h-[40px] px-3.5 rounded-full cursor-pointer hover:text-accent transition-colors"
                >
                  ← Prev
                </button>
                <span className="text-white/75 tabular-nums px-1">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(archiveEntries.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[40px] px-3.5 rounded-full cursor-pointer hover:text-accent transition-colors"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section id="archive" className="py-16 md:py-24">
      <div className="editorial-container">{content}</div>
    </section>
  );
}
