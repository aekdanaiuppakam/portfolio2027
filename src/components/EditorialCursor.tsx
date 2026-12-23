"use client";

import { useEffect, useRef, useState } from "react";

export function EditorialCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(tagged?.getAttribute("data-cursor") || null);
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    const handleClick = () => {
      requestAnimationFrame(() => {
        const el = document.elementFromPoint(mouseX, mouseY) as HTMLElement | null;
        const tagged = el?.closest?.("[data-cursor]") as HTMLElement | null;
        setLabel(tagged?.getAttribute("data-cursor") || null);
      });
    };

    const animate = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX + 16}px, ${curY + 16}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!visible || !label) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="hidden lg:flex fixed top-0 left-0 z-[70] pointer-events-none items-center gap-1.5 glass-pill rounded-full px-3 py-1 font-mono-meta text-[10px] text-ink"
      style={{ willChange: "transform" }}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
      <span>{label}</span>
    </div>
  );
}
