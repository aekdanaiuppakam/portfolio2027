"use client";

import { useEffect, useRef, useState } from "react";
import { useStudio } from "./StudioProvider";

interface MinimalVideoPlayerProps {
  src: string;
  poster?: string;
  aspectClass?: string;
  autoPlay?: boolean;
  darkChrome?: boolean;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function MinimalVideoPlayer({
  src,
  poster,
  aspectClass = "aspect-[16/9]",
  autoPlay = false,
  darkChrome = false,
}: MinimalVideoPlayerProps) {
  const { reducedMotion } = useStudio();
  const effectiveAutoPlay = autoPlay && !reducedMotion;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(effectiveAutoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const handleTime = () => setCurrentTime(el.currentTime);
    const handleMeta = () => setDuration(el.duration || 0);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    el.addEventListener("timeupdate", handleTime);
    el.addEventListener("loadedmetadata", handleMeta);
    el.addEventListener("play", handlePlay);
    el.addEventListener("pause", handlePause);

    if (reducedMotion && !el.paused) {
      el.pause();
      setIsPlaying(false);
    }

    return () => {
      el.removeEventListener("timeupdate", handleTime);
      el.removeEventListener("loadedmetadata", handleMeta);
      el.removeEventListener("play", handlePlay);
      el.removeEventListener("pause", handlePause);
    };
  }, [reducedMotion]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    el.currentTime = ratio * duration;
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = videoRef.current;
    if (!el || !duration) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      el.currentTime = Math.min(duration, el.currentTime + 2);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      el.currentTime = Math.max(0, el.currentTime - 2);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlay();
    }
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="w-full space-y-2.5">
      <div
        className={`relative w-full ${aspectClass} rounded-[18px] bg-ink overflow-hidden cursor-pointer border border-[var(--rule)]`}
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay={effectiveAutoPlay}
          muted={isMuted}
          loop
          playsInline
          className="w-full h-full object-cover"
        />

        {!isPlaying && (
          <div className="absolute inset-0 bg-ink/25 flex items-center justify-center">
            <span className="glass-pill rounded-full px-5 py-2.5 text-[13px] font-medium text-ink">
              Play Film ▶
            </span>
          </div>
        )}
      </div>

      {/* Frosted Liquid Glass Control Pill (Touch + Keyboard Accessible) */}
      <div
        className={`rounded-full px-3 sm:px-4 py-1 flex items-center gap-3 sm:gap-4 font-mono-meta text-[11px] ${
          darkChrome
            ? "bg-white/12 backdrop-blur-xl border border-white/18 text-[#FAF9F6]/90"
            : "glass-inset text-ink-secondary"
        }`}
      >
        <button
          type="button"
          onClick={togglePlay}
          className={`min-h-[40px] px-2 cursor-pointer hover:text-accent transition-colors font-medium ${
            darkChrome ? "text-[#FAF9F6]" : "text-ink"
          }`}
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        {/* Capsule Progress Scrub Bar */}
        <div
          onClick={handleSeek}
          onKeyDown={handleSliderKeyDown}
          role="slider"
          aria-label="Video timeline"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          tabIndex={0}
          className="relative flex-1 h-8 flex items-center cursor-pointer rounded-full"
        >
          <div
            className={`w-full h-[3px] rounded-full ${
              darkChrome ? "bg-white/25" : "bg-ink/18"
            }`}
          />
          <div
            className="absolute left-0 h-[3px] rounded-full bg-accent transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="tabular-nums shrink-0">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          className="min-h-[40px] px-2 cursor-pointer hover:text-accent transition-colors shrink-0"
        >
          {isMuted ? "Muted" : "Sound"}
        </button>
      </div>
    </div>
  );
}
