"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/data/site";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function OpeningCurtain() {
  const [show, setShow] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const seen = sessionStorage.getItem("aekdanai-curtain-seen");
      if (reduced || seen) return;

      sessionStorage.setItem("aekdanai-curtain-seen", "1");
      setShow(true);

      const start = performance.now();
      const duration = 680;
      let rafId = 0;

      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        // Ease-out cubic progression
        const eased = 1 - Math.pow(1 - t, 3);
        setCount(Math.round(eased * 100));
        if (t < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setTimeout(() => setShow(false), 120);
        }
      };

      rafId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(rafId);
    } catch {
      return;
    }
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[80] bg-[#111110] text-[#F4F2EC] flex flex-col justify-between p-6 md:p-12"
        >
          <div className="flex items-center justify-between font-mono-meta text-[#F4F2EC]/60">
            <span>{siteConfig.name} — ARCHIVAL MONOGRAPH</span>
            <span>{siteConfig.edition}</span>
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-[#F4F2EC]/20 pt-6">
            <div className="space-y-1">
              <span className="font-mono-meta text-[#D9381E] block">
                LOADING PLATE
              </span>
              <p className="font-display-serif italic text-2xl md:text-4xl text-[#F4F2EC]">
                Graphic Systems, Print Objects &amp; Motion
              </p>
            </div>

            <span className="text-[clamp(3.2rem,9vw,7.5rem)] leading-none tracking-[-0.04em] font-light tabular-nums">
              {String(count).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
