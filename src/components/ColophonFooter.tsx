"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";
import { useStudio } from "./StudioProvider";

export function ColophonFooter() {
  const [copied, setCopied] = useState(false);
  const { reducedMotion } = useStudio();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="pt-16 pb-10 md:pt-24 md:pb-12 rule-t">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 md:pb-20">
          <div className="lg:col-span-8 space-y-5">
            <span className="font-mono-meta text-[11.5px] text-ink-secondary block">
              Inquiries &amp; Collaboration
            </span>

            <h2 className="text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[0.96] tracking-[-0.03em] font-medium text-ink">
              {siteConfig.contact.headlinePrefix}{" "}
              <em className="font-display-serif italic font-normal">
                {siteConfig.contact.headlineItalic}
              </em>
            </h2>

            <p className="text-[15.5px] leading-[1.78] text-ink/88 max-w-[52ch]">
              {siteConfig.contact.note}
            </p>

            {/* Large Interactive Copyable Email */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor={copied ? "COPIED ✓" : "COPY EMAIL"}
                className="group text-left cursor-pointer min-h-[44px]"
                aria-label="Copy email address"
              >
                <span className="block text-[clamp(1.25rem,2.4vw,2rem)] tracking-[-0.02em] font-medium text-ink border-b border-ink pb-1 group-hover:text-accent group-hover:border-accent transition-colors">
                  {siteConfig.contact.email}
                </span>
              </button>

              <span
                className={`rounded-full font-mono-meta text-[11px] px-3 py-1 border transition-colors ${
                  copied
                    ? "border-accent text-accent"
                    : "border-[var(--rule-strong)] text-ink-secondary"
                }`}
              >
                {copied ? "Copied ✓" : "Tap to copy"}
              </span>
            </div>
          </div>

          {/* Right Column: Social Directory */}
          <div className="lg:col-span-3 lg:col-start-10 flex flex-col justify-end">
            <span className="font-mono-meta text-[11px] text-ink-secondary block mb-4">
              Channels
            </span>
            <ul className="space-y-2">
              {siteConfig.contact.socials.map((item) => (
                <li key={item.label} className="rule-b">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] flex items-center justify-between text-[15px] text-ink hover:text-accent transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-meta">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Editorial Colophon Strip */}
        <div className="pt-6 rule-t flex flex-wrap items-center justify-between gap-4 font-mono-meta text-[11px] text-ink-secondary">
          <span>
            © 2026 {siteConfig.name} — ALL RIGHTS RESERVED
          </span>
          <span className="hidden md:inline">
            PLUS JAKARTA · INSTRUMENT SERIF · IBM PLEX THAI · PRESS [G] FOR GRID
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] px-3.5 glass-badge rounded-full text-ink hover:text-accent transition-colors cursor-pointer"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
