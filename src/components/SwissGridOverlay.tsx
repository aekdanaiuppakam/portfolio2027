"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useStudio } from "./StudioProvider";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SwissGridOverlay() {
  const { showGrid } = useStudio();

  return (
    <AnimatePresence>
      {showGrid && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-50 pointer-events-none select-none"
        >
          {/* 12-Column Architectural Print Grid */}
          <div className="editorial-container h-full">
            <div className="h-full grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-full border-x border-accent/25 bg-accent/[0.03] flex flex-col justify-between py-16 ${
                    idx >= 8
                      ? "hidden lg:flex"
                      : idx >= 4
                      ? "hidden md:flex"
                      : "flex"
                  }`}
                >
                  <span className="font-mono-meta text-[9px] text-accent/70 text-center">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono-meta text-[9px] text-accent/70 text-center">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Corner Print Crop Marks */}
          {/* Top-Left */}
          <div className="fixed top-3 left-3 w-5 h-5 border-t border-l border-accent/80" />
          {/* Top-Right */}
          <div className="fixed top-3 right-3 w-5 h-5 border-t border-r border-accent/80" />
          {/* Bottom-Left */}
          <div className="fixed bottom-3 left-3 w-5 h-5 border-b border-l border-accent/80" />
          {/* Bottom-Right */}
          <div className="fixed bottom-3 right-3 w-5 h-5 border-b border-r border-accent/80" />

          {/* Registration Center Marks */}
          <div className="fixed top-1/2 left-2.5 -translate-y-1/2 font-mono-meta text-accent/75 text-xs">
            ⊕
          </div>
          <div className="fixed top-1/2 right-2.5 -translate-y-1/2 font-mono-meta text-accent/75 text-xs">
            ⊕
          </div>

          {/* Bottom Spec HUD */}
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 glass-pill rounded-full px-4 py-1.5 font-mono-meta text-[10px] text-ink flex items-center gap-2.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            <span>SWISS GRID ACTIVE · 12 COL · PRESS [G] TO HIDE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
