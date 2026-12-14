import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { linkProps } from "@/lib/links";
import { getProjectLinks, isPlaceholder } from "@/lib/projects";
import { TechChip } from "./TechIcon";

export function ProjectCard({ p }: { p: Project }) {
  const projectLinks = getProjectLinks(p);
  const clickable = !isPlaceholder(p);

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-[22px]">
      <div className="flex justify-between gap-2 font-mono text-xs text-muted">
        <span>{p.type}</span>
        {p.status === "in-progress" ? (
          <span className="text-warn">● in progress</span>
        ) : (
          <span>{p.year}</span>
        )}
      </div>
      <h3 className="text-xl font-medium">
        {clickable ? (
          <Link
            href={`/projects/${p.slug}`}
            className="inline-flex items-center gap-1.5 !text-fg transition-colors hover:!text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {p.title}
          </Link>
        ) : (
          p.title
        )}
      </h3>
      <p className="text-[15px] text-soft">{p.summary}</p>
      <div className="flex flex-wrap gap-2">
        {p.stack.map((s, i) => (
          <TechChip key={`${s}-${i}`} name={s} />
        ))}
      </div>
      {projectLinks.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-5 pt-1 font-mono text-sm">
          {projectLinks.map((l) => (
            <a key={`${l.label}-${l.href}`} href={l.href} {...linkProps(l.href)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
