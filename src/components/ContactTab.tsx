"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/data/site";

export function ContactTab() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Brand Identity",
  ]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.contact.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      {/* Opening Header */}
      <section className="space-y-3 px-1">
        <span className="font-mono-meta text-[11.5px] text-ink-secondary block">
          Inquiries &amp; New Commissions
        </span>
        <h2 className="text-[clamp(2.2rem,5vw,4.4rem)] leading-[0.96] tracking-[-0.032em] font-medium text-ink">
          {siteConfig.contact.headlinePrefix}{" "}
          <em className="font-display-serif italic font-normal">
            {siteConfig.contact.headlineItalic}
          </em>
        </h2>
        <p className="text-[15.5px] leading-[1.78] text-ink/88 max-w-[54ch]">
          {siteConfig.contact.note}
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Direct Details Glass Card */}
        <div className="xl:col-span-5 glass-panel rounded-[24px] p-6 space-y-6">
          <div className="space-y-2.5 pb-5 rule-b">
            <span className="font-mono-meta text-[11px] text-ink-secondary block">
              Direct Email
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor={copied ? "COPIED ✓" : "COPY EMAIL"}
              className="group text-left cursor-pointer block w-full min-h-[44px]"
            >
              <span className="block text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-ink group-hover:text-accent transition-colors truncate">
                {siteConfig.contact.email}
              </span>
            </button>
            <span
              className={`inline-block rounded-full px-3 py-1 font-mono-meta text-[10.5px] border ${
                copied
                  ? "border-accent text-accent"
                  : "border-[var(--rule)] text-ink-secondary"
              }`}
            >
              {copied ? "Copied to clipboard ✓" : "Tap to copy"}
            </span>
          </div>

          <div className="space-y-3 pb-5 rule-b text-[13.5px]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">Studio Base</span>
              <span className="font-medium text-ink">{siteConfig.location}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">Availability</span>
              <span className="font-medium text-ink">
                {siteConfig.availability.status}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-ink-secondary">Response</span>
              <span className="font-medium text-ink">
                {siteConfig.contact.responseTime}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="font-mono-meta text-[11px] text-ink-secondary block">
              Social Channels
            </span>
            <div className="grid grid-cols-2 gap-2">
              {siteConfig.contact.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-inset rounded-[12px] min-h-[44px] px-3.5 py-2.5 flex items-center justify-between text-[13.5px] font-medium text-ink hover:text-accent transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-meta text-[11px]">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Frosted Inquiry Form Panel */}
        <div className="xl:col-span-7 glass-panel rounded-[24px] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-5 py-2">
              <div className="inline-flex items-center gap-2 rounded-full glass-inset px-3 py-1 font-mono-meta text-[11px] text-accent">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Inquiry Ready</span>
              </div>
              <h3 className="text-2xl font-medium tracking-[-0.02em] text-ink">
                ขอบคุณครับคุณ {name} — เตรียมรายละเอียดโปรเจกต์เรียบร้อยแล้ว
              </h3>
              <p className="text-[15px] leading-[1.78] text-ink/88">
                ขอบเขตงานที่เลือก:{" "}
                <span className="text-ink font-medium">
                  {selectedScopes.length > 0
                    ? selectedScopes.join(" · ")
                    : "General Inquiry"}
                </span>
                <br />
                กดปุ่มด้านล่างเพื่อส่งผ่านแอปอีเมลพร้อมข้อความที่พิมพ์ไว้ได้ทันทีครับ
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    `Project Inquiry — ${selectedScopes.join(", ") || "Design"}`
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nScope: ${selectedScopes.join(
                      ", "
                    )}\n\n${message}`
                  )}`}
                  className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)] text-[13.5px] font-medium hover:bg-accent hover:text-[#FAF9F6] transition-colors"
                >
                  Open in Mail App ↗
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="min-h-[44px] px-4 py-2.5 rounded-full glass-inset text-[13.5px] font-medium text-ink hover:text-accent transition-colors cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Scope Chips */}
              <div className="space-y-2.5">
                <span className="font-mono-meta text-[11px] text-ink-secondary block">
                  01 · Project Scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.contact.projectScopes.map((scope) => {
                    const active = selectedScopes.includes(scope);
                    return (
                      <button
                        key={scope}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleScope(scope)}
                        className={`min-h-[40px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)]"
                            : "glass-inset text-ink-secondary hover:text-ink"
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-2">
                  <span className="font-mono-meta text-[11px] text-ink-secondary block">
                    02 · Your Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ชื่อหรือชื่อสตูดิโอของคุณ"
                    className="w-full min-h-[44px] glass-inset rounded-[14px] px-4 py-2.5 text-[16px] sm:text-[15px] text-ink placeholder:text-ink-secondary/75 focus:border-accent transition-colors"
                  />
                </label>

                <label className="block space-y-2">
                  <span className="font-mono-meta text-[11px] text-ink-secondary block">
                    03 · Email Address *
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="w-full min-h-[44px] glass-inset rounded-[14px] px-4 py-2.5 text-[16px] sm:text-[15px] text-ink placeholder:text-ink-secondary/75 focus:border-accent transition-colors"
                  />
                </label>
              </div>

              {/* Brief */}
              <label className="block space-y-2">
                <span className="font-mono-meta text-[11px] text-ink-secondary block">
                  04 · Project Brief &amp; Timeline *
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="เล่าโจทย์โปรเจกต์ สิ่งที่อยากออกแบบ หรือช่วงเวลาที่วางแผนไว้คร่าวๆ..."
                  className="w-full glass-inset rounded-[16px] px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-ink-secondary/75 focus:border-accent transition-colors resize-y"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-mono-meta text-[11px] text-ink-secondary">
                  Direct · No Middlemen
                </span>
                <button
                  type="submit"
                  data-cursor="SEND INQUIRY →"
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-[var(--glass-active-bg)] text-[var(--glass-active-ink)] text-[13.5px] font-medium hover:bg-accent hover:text-[#FAF9F6] transition-colors cursor-pointer flex items-center gap-2.5"
                >
                  <span>Send Inquiry</span>
                  <span>→</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
