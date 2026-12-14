import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectScreenshots } from "@/components/ProjectScreenshots";
import { TechChip } from "@/components/TechIcon";
import { portfolio } from "@/data/portfolio";
import { linkProps } from "@/lib/links";
import {
  getAdjacentProjects,
  getCategoryLabel,
  getProjectBySlug,
  getProjectLinks,
  getPublishedProjects,
} from "@/lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} · ${portfolio.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const categoryLabel = getCategoryLabel(project.category);
  const projectLinks = getProjectLinks(project);
  const { prev, next } = getAdjacentProjects(project.slug);
  const hasContextBlocks = Boolean(
    project.role || project.problem || project.solution
  );

  return (
    <main className="mx-auto w-full max-w-[1120px] flex-1 px-6 pb-24 md:px-10">
      <div className="flex flex-col gap-5 pb-10 pt-14 md:pt-20">
        <Link href="/projects" className="self-start font-mono text-sm">
          ← all projects
        </Link>

        <p className="font-mono text-sm text-accent">
          {`// cat ./projects/${project.slug}`}
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
          <span>{categoryLabel}</span>
          <span aria-hidden>·</span>
          <span>{project.type}</span>
          {project.year && (
            <>
              <span aria-hidden>·</span>
              <span>{project.year}</span>
            </>
          )}
          {project.status === "featured" && (
            <span className="text-accent">★ featured</span>
          )}
          {project.status === "in-progress" && (
            <span className="text-warn">● in progress</span>
          )}
        </div>

        <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-6xl">
          {project.title}
        </h1>

        <p className="max-w-[760px] text-lg text-soft md:text-xl">
          {project.summary}
        </p>

        {projectLinks.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-sm">
            {projectLinks.map((l, i) => (
              <a
                key={`${l.label}-${l.href}`}
                href={l.href}
                {...linkProps(l.href)}
                className={
                  i === 0 && project.websiteUrl && l.href === project.websiteUrl
                    ? "inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-medium !text-bg transition-opacity hover:opacity-90"
                    : "inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 !text-fg transition-colors hover:border-accent hover:!text-accent"
                }
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {hasContextBlocks && (
        <section className="flex flex-col gap-6 border-t border-line py-10 md:py-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            {"// overview"}
          </h2>
          {project.role && (
            <div className="flex flex-col gap-1">
              <h3 className="font-mono text-xs text-accent">role</h3>
              <p className="max-w-[760px] text-base text-soft">{project.role}</p>
            </div>
          )}
          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.problem && (
                <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-6">
                  <h3 className="font-mono text-xs text-accent">the problem</h3>
                  <p className="text-[15px] text-soft">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-6">
                  <h3 className="font-mono text-xs text-accent">the solution</h3>
                  <p className="text-[15px] text-soft">{project.solution}</p>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      <section className="flex flex-col gap-5 border-t border-line py-10 md:py-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          {"// screenshots"}
        </h2>
        <ProjectScreenshots
          screenshots={project.screenshots}
          projectTitle={project.title}
        />
      </section>

      {project.highlights && project.highlights.length > 0 && (
        <section className="flex flex-col gap-4 border-t border-line py-10 md:py-12">
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
            {"// key highlights"}
          </h2>
          <ul className="flex max-w-[760px] flex-col gap-2.5 font-mono text-[13px] leading-[1.85] text-soft">
            {project.highlights.map((h, i) => (
              <li key={`${h}-${i}`} className="flex gap-2.5">
                <span className="shrink-0 text-accent" aria-hidden>
                  ›
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-4 border-t border-line py-10 md:py-12">
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
          {"// tech stack"}
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s, i) => (
            <TechChip key={`${s}-${i}`} name={s} />
          ))}
        </div>
      </section>

      {(prev || next) && (
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2"
        >
          <div>
            {prev && (
              <Link
                href={`/projects/${prev.slug}`}
                className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="font-mono text-xs text-muted">
                  ← previous project
                </span>
                <span className="text-lg font-medium text-fg">{prev.title}</span>
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="flex flex-col items-end gap-1 rounded-xl border border-line bg-surface p-5 text-right transition-colors hover:border-accent"
              >
                <span className="font-mono text-xs text-muted">
                  next project →
                </span>
                <span className="text-lg font-medium text-fg">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </main>
  );
}
