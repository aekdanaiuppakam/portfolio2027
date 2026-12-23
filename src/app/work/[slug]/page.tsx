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
          <div className="pb-6 rule-b flex items-center justify-between font-mono-meta text-ink-secondary">
            <Link
              href="/"
              className="editorial-link text-ink hover:text-accent transition-colors"
            >
              ← BACK TO MONOGRAPH
            </Link>
            <span>
              CASE STUDY {project.index} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          {/* Editorial Title Block */}
          <header className="pt-10 pb-10 md:pt-14 md:pb-12 rule-b">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4 font-mono-meta text-ink-secondary">
              <span>{project.category}</span>
              <span>
                [{project.format}] · {project.year}
              </span>
            </div>

            <h1 className="text-[clamp(2.6rem,6.5vw,5.8rem)] leading-[0.95] tracking-[-0.03em] font-normal text-ink">
              {project.title}
            </h1>
            <p className="pt-4 text-lg md:text-xl text-ink-secondary font-normal">
              {project.subtitle}
            </p>
          </header>

          {/* 4-Column Swiss Metadata Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-7 rule-b">
            <div>
              <span className="font-mono-meta text-ink-secondary block mb-1.5">
                CLIENT
              </span>
              <span className="text-sm text-ink">{project.client}</span>
            </div>
            <div>
              <span className="font-mono-meta text-ink-secondary block mb-1.5">
                ROLE
              </span>
              <span className="text-sm text-ink">{project.role}</span>
            </div>
            <div>
              <span className="font-mono-meta text-ink-secondary block mb-1.5">
                DELIVERABLES
              </span>
              <span className="text-sm text-ink">{project.deliverables}</span>
            </div>
            <div>
              <span className="font-mono-meta text-ink-secondary block mb-1.5">
                YEAR
              </span>
              <span className="text-sm text-ink tabular-nums">{project.year}</span>
            </div>
          </div>

          {/* Editorial Brief (Asymmetric 12-Col) */}
          <section className="py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 rule-b">
            <div className="lg:col-span-5">
              <span className="font-mono-meta text-ink-secondary block mb-3">
                OVERVIEW
              </span>
              <p className="text-[19px] md:text-[22px] leading-[1.55] tracking-[-0.01em] text-ink font-normal">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <span className="font-mono-meta text-ink-secondary block mb-2.5">
                  THE CHALLENGE
                </span>
                <p className="text-[15px] leading-[1.78] text-ink/85">
                  {project.challenge}
                </p>
              </div>
              <div>
                <span className="font-mono-meta text-ink-secondary block mb-2.5">
                  VISUAL APPROACH
                </span>
                <p className="text-[15px] leading-[1.78] text-ink/85">
                  {project.approach}
                </p>
              </div>
            </div>
          </section>

          {/* Modular Editorial Media Spreads */}
          <section className="pt-14 md:pt-20 space-y-16 md:space-y-24">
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
                    <figcaption className="flex flex-wrap items-baseline justify-between gap-3 pt-1 font-mono-meta text-ink-secondary">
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
                        <figcaption className="flex items-baseline justify-between gap-3 font-mono-meta text-ink-secondary">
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
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end py-6 rule-y"
                >
                  <div className="lg:col-span-4 space-y-3 lg:pb-2">
                    <span className="font-mono-meta text-accent block">
                      {block.figure}
                    </span>
                    <h2 className="text-xl font-normal tracking-[-0.015em] text-ink">
                      {block.noteTitle}
                    </h2>
                    <p className="text-[15px] leading-[1.75] text-ink-secondary">
                      {block.noteBody}
                    </p>
                  </div>
                  <div className="lg:col-span-7 lg:col-start-6">
                    <div
                      className={`w-full rounded-[18px] border border-[var(--rule)] bg-surface overflow-hidden ${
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
          <section className="mt-24 pt-12 rule-t">
            <span className="font-mono-meta text-ink-secondary block mb-4">
              NEXT PROJECT
            </span>
            <Link
              href={`/work/${nextProject.slug}`}
              className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 py-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono-meta text-ink-secondary group-hover:text-accent transition-colors">
                  {nextProject.index}
                </span>
                <span className="text-[clamp(2rem,5vw,4.5rem)] leading-none tracking-[-0.03em] font-normal text-ink group-hover:italic group-hover:font-display-serif transition-all">
                  {nextProject.title}
                </span>
              </div>
              <span className="font-mono-meta text-ink group-hover:text-accent transition-colors">
                VIEW CASE STUDY →
              </span>
            </Link>
          </section>
        </div>
      </main>

      <ColophonFooter />
    </div>
  );
}
