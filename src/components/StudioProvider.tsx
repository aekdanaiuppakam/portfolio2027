"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";

export type StudioTheme = "paper" | "darkroom";

interface StudioContextValue {
  theme: StudioTheme;
  toggleTheme: () => void;
  showGrid: boolean;
  toggleGrid: () => void;
  reducedMotion: boolean;
}

const StudioContext = createContext<StudioContextValue>({
  theme: "paper",
  toggleTheme: () => {},
  showGrid: false,
  toggleGrid: () => {},
  reducedMotion: false,
});

export function useStudio() {
  return useContext(StudioContext);
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<StudioTheme>("paper");
  const [showGrid, setShowGrid] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Restore saved light/dark glass preference
  useEffect(() => {
    try {
      const saved = localStorage.getItem("aekdanai-theme") as StudioTheme | null;
      if (saved === "paper" || saved === "darkroom") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "paper");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "paper");
    }
  }, []);

  // Track prefers-reduced-motion reactively
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: StudioTheme = prev === "paper" ? "darkroom" : "paper";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("aekdanai-theme", next);
      } catch {}
      return next;
    });
  }, []);

  const toggleGrid = useCallback(() => {
    setShowGrid((prev) => !prev);
  }, []);

  // Keyboard shortcut: Press [G] to toggle Swiss 12-Col Print Grid
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "g" || e.key === "G") {
        setShowGrid((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <StudioContext.Provider
      value={{ theme, toggleTheme, showGrid, toggleGrid, reducedMotion }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </StudioContext.Provider>
  );
}
