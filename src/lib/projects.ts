import {
  categories,
  portfolio,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

// A project whose title is still "[Something]" is a placeholder: it can show on the
// home page, but it isn't counted in stats or listed on /projects.
export const isPlaceholder = (p: Project) => p.title.startsWith("[");

export function getPublishedProjects(): Project[] {
  return portfolio.projects.filter((p) => !isPlaceholder(p));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const published = getPublishedProjects();
  const idx = published.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  return {
    prev: idx > 0 ? published[idx - 1] : null,
    next: idx < published.length - 1 ? published[idx + 1] : null,
  };
}

export function getProjectLinks(
  project: Project
): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  const normalize = (url: string) => url.trim().replace(/\/+$/, "");

  if (project.websiteUrl) {
    const normalizedWebsite = normalize(project.websiteUrl);
    const alreadyListed = project.links.some(
      (l) => normalize(l.href) === normalizedWebsite
    );
    if (!alreadyListed) {
      links.push({ label: "Live site ↗", href: project.websiteUrl });
    }
  }

  links.push(...project.links);
  return links;
}

export function getCategoryLabel(category: ProjectCategory): string {
  return categories.find((c) => c.id === category)?.label ?? category;
}
