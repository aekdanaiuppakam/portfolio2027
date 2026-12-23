"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";

export function ColophonFooter() {
  const [copied, setCopied] = useState(false);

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="pt-20 pb-10 md:pt-28 md:pb-12 rule-t scroll-mt-14">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 md:pb-24">
          <div className="lg:col-span-8 space-y-6">
            <span className="font-mono-meta text-ink-secondary block">
              04 / INQUIRIES &amp; COLLABORATION
            </span>

            <h2 className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.03em] font-normal text-ink">
              {siteConfig.contact.headlinePrefix}{" "}
              <em className="font-display-serif italic font-normal">
                {siteConfig.contact.headlineItalic}
              </em>
            </h2>

            <p className="text-[15.5px] leading-[1.75] text-ink-secondary max-w-[52ch]">
              {siteConfig.contact.note}
            </p>

            {/* Large Interactive Copyable Email */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor={copied ? "COPIED ✓" : "COPY EMAIL"}
                className="group text-left cursor-pointer"
                aria-label="Copy email address"
              >
                <span className="block text-[clamp(1.35rem,2.6vw,2.2rem)] tracking-[-0.02em] font-normal text-ink border-b border-ink pb-1 group-hover:text-accent group-hover:border-accent transition-colors">
                  {siteConfig.contact.email}
                </span>
              </button>

              <span
                className={`font-mono-meta px-2.5 py-1 border transition-colors ${
                  copied
                    ? "border-accent text-accent"
                    : "border-ink/20 text-ink-secondary"
                }`}
              >
                {copied ? "COPIED ✓" : "CLICK TO COPY"}
              </span>
            </div>
          </div>

          {/* Right Column: Social Directory */}
          <div className="lg:col-span-3 lg:col-start-10 flex flex-col justify-end">
            <span className="font-mono-meta text-ink-secondary block mb-4">
              CHANNELS
            </span>
            <ul className="space-y-2.5">
              {siteConfig.contact.socials.map((item) => (
                <li key={item.label} className="rule-b pb-2.5">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-[15px] text-ink hover:text-accent transition-colors"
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
        <div className="pt-6 rule-t flex flex-wrap items-center justify-between gap-4 font-mono-meta text-ink-secondary">
          <span>
            © 2026 {siteConfig.name} — ALL RIGHTS RESERVED
          </span>
          <span className="hidden md:inline">
            SET IN INSTRUMENT SERIF, IBM PLEX SANS THAI &amp; MONO · PRESS [G] FOR GRID
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-ink hover:text-accent transition-colors cursor-pointer"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
