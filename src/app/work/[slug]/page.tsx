import Link from "next/link";
import { notFound } from "next/navigation";
import { Masthead } from "@/components/Masthead";
import { ColophonFooter } from "@/components/ColophonFooter";
import { MinimalVideoPlayer } from "@/components/MinimalVideoPlayer";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.index} ${project.title} — AEKDANAI`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Masthead />

      <main className="pt-8 pb-20 md:pt-12 md:pb-28">
        <div className="editorial-container">
          {/* Back Breadcrumb */}
          <div className="pb-5 rule-b flex flex-wrap items-center justify-between gap-3 font-mono-meta text-[11.5px] text-ink-secondary">
            <Link
              href="/#works"
              className="editorial-link min-h-[40px] text-ink hover:text-accent transition-colors"
            >
              ← Back to Monograph
            </Link>
            <span>
              Case Study {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          {/* Editorial Title Block */}
          <header className="pt-10 pb-10 md:pt-12 md:pb-12">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4 font-mono-meta text-[11.5px] text-ink-secondary">
              <span>{project.category}</span>
              <span>
                [{project.format}] · {project.year}
              </span>
            </div>

            <h1 className="text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.03em] font-medium text-ink">
              {project.title}
            </h1>
            <p className="pt-4 text-lg md:text-xl text-ink-secondary font-normal">
              {project.subtitle}
            </p>
          </header>

          {/* 4-Column Metadata Glass Inset */}
          <div className="glass-panel rounded-[22px] p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <span className="font-mono-meta text-[11px] text-ink-secondary block mb-1.5">
                Client
              </span>
              <span className="text-[14.5px] font-medium text-ink">
                {project.client}
              </span>
            </div>
            <div>
              <span className="font-mono-meta text-[11px] text-ink-secondary block mb-1.5">
                Role
              </span>
              <span className="text-[14.5px] font-medium text-ink">
                {project.role}
              </span>
            </div>
            <div>
              <span className="font-mono-meta text-[11px] text-ink-secondary block mb-1.5">
                Deliverables
              </span>
              <span className="text-[14.5px] font-medium text-ink">
                {project.deliverables}
              </span>
            </div>
            <div>
              <span className="font-mono-meta text-[11px] text-ink-secondary block mb-1.5">
                Year
              </span>
              <span className="text-[14.5px] font-medium text-ink tabular-nums">
                {project.year}
              </span>
            </div>
          </div>

          {/* Editorial Brief (High-Contrast Thai Readability) */}
          <section className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 rule-b">
            <div className="lg:col-span-5">
              <span className="font-mono-meta text-[11.5px] text-ink-secondary block mb-3">
                Overview
              </span>
              <p className="text-[19px] md:text-[21px] leading-[1.62] tracking-[-0.01em] text-ink font-normal">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <span className="font-mono-meta text-[11.5px] text-ink-secondary block mb-2.5">
                  The Challenge
                </span>
                <p className="text-[15.5px] leading-[1.82] text-ink/92">
                  {project.challenge}
                </p>
              </div>
              <div>
                <span className="font-mono-meta text-[11.5px] text-ink-secondary block mb-2.5">
                  Visual Approach
                </span>
                <p className="text-[15.5px] leading-[1.82] text-ink/92">
                  {project.approach}
                </p>
              </div>
            </div>
          </section>

          {/* Modular Editorial Media Spreads */}
          <section className="pt-12 md:pt-16 space-y-14 md:space-y-20">
            {project.spreads.map((block, idx) => {
              if (block.type === "full") {
                return (
                  <figure key={idx} className="space-y-3">
                    {block.mediaType === "video" ? (
                      <MinimalVideoPlayer
                        src={block.src}
                        poster={block.poster}
                        aspectClass={block.aspect || "aspect-[16/9]"}
                        autoPlay
                      />
                    ) : (
                      <div
                        className={`w-full rounded-[18px] border border-[var(--rule)] bg-surface overflow-hidden ${
                          block.aspect || "aspect-[16/10]"
                        }`}
                      >
                        <img
                          src={block.src}
                          alt={block.caption}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-3 pt-1 font-mono-meta text-[11px] text-ink-secondary">
                      <span className="text-ink">{block.figure}</span>
                      <span>{block.caption}</span>
                    </figcaption>
                  </figure>
                );
              }

              if (block.type === "diptych") {
                return (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
                  >
                    {block.items.map((item) => (
                      <figure key={item.figure} className="space-y-2.5">
                        <div
                          className={`w-full rounded-[18px] border border-[var(--rule)] bg-surface overflow-hidden ${
                            item.aspect || "aspect-[4/5]"
                          }`}
                        >
                          <img
                            src={item.src}
                            alt={item.caption}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <figcaption className="flex items-baseline justify-between gap-3 font-mono-meta text-[11px] text-ink-secondary">
                          <span className="text-ink">{item.figure}</span>
                          <span className="text-right">{item.caption}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                );
              }

              // Offset Curator Spread
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-[24px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 space-y-3">
                    <span className="font-mono-meta text-[11px] text-accent block">
                      {block.figure}
                    </span>
                    <h2 className="text-xl font-semibold tracking-[-0.015em] text-ink">
                      {block.noteTitle}
                    </h2>
                    <p className="text-[15px] leading-[1.8] text-ink/88">
                      {block.noteBody}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <div
                      className={`w-full rounded-[16px] border border-[var(--rule)] bg-surface overflow-hidden ${
                        block.aspect || "aspect-[16/10]"
                      }`}
                    >
                      <img
                        src={block.src}
                        alt={block.noteTitle}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Next Project Editorial Footer */}
          <section className="mt-20 pt-10 rule-t">
            <span className="font-mono-meta text-[11px] text-ink-secondary block mb-4">
              Next Project
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group glass-panel rounded-[22px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-accent/50 transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-meta text-[12px] text-ink-secondary group-hover:text-accent transition-colors">
                  {nextProject.index}
                </span>
                <span className="text-[clamp(1.8rem,4.5vw,3.6rem)] leading-none tracking-[-0.03em] font-medium text-ink">
                  {nextProject.title}
                </span>
              </div>
              <span className="glass-pill rounded-full px-4 py-2 font-mono-meta text-[11px] text-ink group-hover:text-accent transition-colors self-start sm:self-auto">
                View Case Study →
              </span>
            </Link>
          </section>
        </div>
      </main>

      <ColophonFooter />
    </div>
  );
}
