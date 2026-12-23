"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { archiveEntries, ArchiveEntry } from "@/data/archive";
import { MinimalVideoPlayer } from "./MinimalVideoPlayer";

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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [deskMode, setDeskMode] = useState<"desk" | "grid">("desk");
  const [zOrders, setZOrders] = useState<number[]>(() =>
    archiveEntries.map((_, i) => i + 1)
  );
  const [resetSeed, setResetSeed] = useState(0);
  const topZRef = useRef(archiveEntries.length + 1);
  const deskRef = useRef<HTMLDivElement | null>(null);
  const dragMovedRef = useRef(false);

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
    };
  }, [selectedIndex, handlePrev, handleNext]);

  const content = (
    <div className="space-y-6">
      {/* Header + Liquid Segmented Desk Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono-meta text-[10.5px] text-ink-secondary block mb-1.5">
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
          <span className="hidden xl:inline text-[12px] text-ink-secondary mr-1">
            {deskMode === "desk"
              ? "Drag prints freely · Tap to inspect"
              : "Aligned contact sheet"}
          </span>

          <div className="hidden md:flex items-center gap-0.5 glass-inset rounded-full p-1">
            <button
              type="button"
              onClick={handleScatterReset}
              className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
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
              className={`px-3.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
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

      {/* DESKTOP FROSTED STUDIO PROOF LIGHT-TABLE */}
      {deskMode === "desk" && (
        <div className="hidden md:block">
          <div
            ref={deskRef}
            className="proof-desk-surface rounded-[24px] relative w-full h-[590px] xl:h-[640px] overflow-hidden select-none"
          >
            <div className="absolute top-3.5 left-4 font-mono-meta text-[10px] text-ink-secondary/75 pointer-events-none">
              Proof Table 01 · Scale 1:1
            </div>
            <div className="absolute top-3.5 right-4 font-mono-meta text-[10px] text-ink-secondary/75 pointer-events-none">
              {String(archiveEntries.length).padStart(2, "0")} Specimens
            </div>
            <div className="absolute bottom-3.5 left-4 font-mono-meta text-[10px] text-ink-secondary/65 pointer-events-none">
              ⊕ Registration Light-Table
            </div>
            <div className="absolute bottom-3.5 right-4 font-mono-meta text-[10px] text-ink-secondary/65 pointer-events-none">
              Drag to Arrange · Click to Inspect
            </div>

            {archiveEntries.map((item, idx) => {
              const slot = SCATTER_SLOTS[idx % SCATTER_SLOTS.length];
              return (
                <motion.div
                  key={`${item.id}-${resetSeed}`}
                  drag
                  dragConstraints={deskRef}
                  dragElastic={0.08}
                  dragMomentum={false}
                  initial={{ opacity: 0, scale: 0.94, rotate: slot.rotate }}
                  animate={{ opacity: 1, scale: 1, rotate: slot.rotate }}
                  whileDrag={{ scale: 1.045, rotate: 0, cursor: "grabbing" }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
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
                  style={{
                    left: slot.left,
                    top: slot.top,
                    width: slot.width,
                    zIndex: zOrders[idx],
                  }}
                  data-cursor="DRAG / INSPECT"
                  className="absolute glass-panel rounded-[16px] p-2.5 cursor-grab active:cursor-grabbing group transition-colors hover:border-accent/60"
                >
                  <div className="flex items-center justify-between pb-2 px-0.5 font-mono-meta text-[9.5px] text-ink-secondary">
                    <span className="group-hover:text-accent transition-colors">
                      {item.code}
                    </span>
                    <span>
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
                    <span className="text-[12px] font-medium text-ink truncate">
                      {item.title}
                    </span>
                    <span className="font-mono-meta text-[9.5px] text-ink-secondary shrink-0">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* TIDY CONTACT SHEET GRID */}
      <div className={deskMode === "desk" ? "md:hidden" : "block"}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
        >
          {archiveEntries.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor="INSPECT"
              className="group text-left p-3 glass-panel rounded-[20px] hover:border-accent/50 transition-colors cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between px-0.5 font-mono-meta text-[10px] text-ink-secondary">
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
                  <span className="absolute bottom-2 right-2 glass-badge rounded-full px-2 py-0.5 font-mono-meta text-[9px] text-ink">
                    ▶
                  </span>
                )}
              </div>

              <div className="px-0.5 space-y-0.5">
                <p className="text-[13px] font-medium text-ink truncate">
                  {item.title}
                </p>
                <p className="font-mono-meta text-[9.5px] text-ink-secondary truncate">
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-[#0A0A0B]/88 backdrop-blur-2xl text-[#FAF9F6] flex flex-col justify-between p-5 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="rounded-full bg-white/10 backdrop-blur-xl border border-white/15 px-4 py-1.5 flex items-center gap-3 font-mono-meta text-[10.5px]">
                <span className="text-accent">{selectedItem.code}</span>
                <span>{selectedItem.title}</span>
                <span className="hidden sm:inline text-white/50">
                  {selectedItem.dimensions}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/15 px-4 py-1.5 font-mono-meta text-[10.5px] cursor-pointer transition-colors"
              >
                Close [ESC]
              </button>
            </div>

            <div
              className="flex-1 flex items-center justify-center py-6 min-h-0"
              onClick={(e) => {
                if (e.target === e.currentTarget) setSelectedIndex(null);
              }}
            >
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="w-full max-w-4xl max-h-full flex flex-col items-center justify-center"
              >
                {selectedItem.mediaType === "video" ? (
                  <MinimalVideoPlayer
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    aspectClass="aspect-[16/9]"
                    autoPlay
                    darkChrome
                  />
                ) : (
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="max-h-[72vh] w-auto max-w-full rounded-[18px] object-contain border border-white/15 shadow-2xl"
                  />
                )}
              </motion.div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-meta text-[10.5px] text-white/60">
                {selectedItem.category} · {selectedItem.year}
              </span>
              <div className="rounded-full bg-white/10 backdrop-blur-xl border border-white/15 px-4 py-1.5 flex items-center gap-5 font-mono-meta text-[10.5px]">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="cursor-pointer hover:text-accent transition-colors"
                >
                  ← Prev
                </button>
                <span className="text-white/55 tabular-nums">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(archiveEntries.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="cursor-pointer hover:text-accent transition-colors"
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
    return <div id="archive">{content}</div>;
  }

  return (
    <section id="archive" className="py-16 md:py-24">
      <div className="editorial-container">{content}</div>
    </section>
  );
}
