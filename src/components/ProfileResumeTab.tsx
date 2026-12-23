import { siteConfig } from "@/data/site";

export function ProfileResumeTab() {
  const { about } = siteConfig;

  return (
    <div className="space-y-10">
      {/* Opening Bio Panel */}
      <section className="glass-panel rounded-[24px] p-6 sm:p-8 space-y-5">
        <span className="font-mono-meta text-[10.5px] text-ink-secondary block">
          Profile &amp; Curriculum Vitae
        </span>
        <h2 className="text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] tracking-[-0.028em] font-medium max-w-[22ch] text-ink">
          Design as{" "}
          <em className="font-display-serif italic font-normal">
            editorial clarity,
          </em>{" "}
          built to endure.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
          {about.paragraphs.map((text, idx) => (
            <p
              key={idx}
              className="text-[15px] leading-[1.8] text-ink/85 font-normal"
            >
              {text}
            </p>
          ))}
        </div>
      </section>

      {/* What I Do — 2x2 Frosted Practice Cards */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between px-1">
          <span className="font-mono-meta text-[10.5px] text-ink-secondary">
            Practice &amp; Services
          </span>
          <span className="font-mono-meta text-[10.5px] text-ink-secondary">
            04 Core Areas
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {about.services.map((service) => (
            <div
              key={service.index}
              className="glass-panel rounded-[22px] p-6 flex flex-col justify-between gap-3.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  {service.title}
                </h3>
                <span className="font-mono-meta text-[10.5px] text-accent shrink-0">
                  {service.index}
                </span>
              </div>
              <p className="text-[14.5px] leading-[1.72] text-ink-secondary">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline + Education / Tools / Clients */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Experience Timeline */}
        <div className="xl:col-span-7 glass-panel rounded-[24px] p-6 sm:p-7 space-y-6">
          <span className="font-mono-meta text-[10.5px] text-ink-secondary block">
            Experience Timeline
          </span>

          <div className="relative pl-6 border-l border-[var(--rule-strong)] space-y-7">
            {about.experience.map((item, idx) => (
              <div key={item.period} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border ${
                    idx === 0
                      ? "bg-accent border-accent"
                      : "bg-canvas border-[var(--rule-strong)]"
                  }`}
                />
                <span className="font-mono-meta text-[10px] text-ink-secondary block mb-1">
                  {item.period}
                </span>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[16.5px] font-semibold text-ink">
                    {item.organization}
                  </h3>
                  <span className="text-[13px] text-ink-secondary">
                    {item.role}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-[1.7] text-ink-secondary">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education, Tools & Clients */}
        <div className="xl:col-span-5 space-y-5">
          <div className="glass-panel rounded-[24px] p-6 space-y-4">
            <span className="font-mono-meta text-[10.5px] text-ink-secondary block">
              Education
            </span>
            {about.education.map((edu) => (
              <div key={edu.period} className="space-y-1">
                <span className="font-mono-meta text-[10px] text-ink-secondary block">
                  {edu.period}
                </span>
                <p className="text-[15px] font-semibold text-ink">
                  {edu.institution}
                </p>
                <p className="text-[13.5px] text-ink-secondary">{edu.degree}</p>
              </div>
            ))}
          </div>

          <div className="glass-panel rounded-[24px] p-6 space-y-4">
            <span className="font-mono-meta text-[10.5px] text-ink-secondary block">
              Software &amp; Craft
            </span>
            <div className="flex flex-wrap gap-1.5">
              {about.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full glass-inset text-[12.5px] font-medium text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
            <p className="text-[13.5px] leading-[1.68] text-ink-secondary pt-1">
              รองรับทั้งงานสิ่งพิมพ์เข้าโรงพิมพ์ (CMYK / Spot Color / Paper Spec) และงาน Motion / Video สำหรับจอจัดแสดงและสื่อดิจิทัล
            </p>
          </div>

          <div className="glass-panel rounded-[24px] p-6 space-y-3.5">
            <span className="font-mono-meta text-[10.5px] text-ink-secondary block">
              Selected Clients
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {about.selectedClients.map((client) => (
                <span
                  key={client}
                  className="text-[13px] text-ink/90 pb-2 rule-b truncate"
                >
                  {client}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
