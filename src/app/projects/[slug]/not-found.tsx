import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-center gap-5 px-6 py-24 md:px-10">
      <p className="font-mono text-sm text-accent">
        {"// 404 · project not found"}
      </p>
      <h1 className="text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
        That project doesn&apos;t exist.
      </h1>
      <p className="max-w-[540px] text-lg text-muted">
        The link may be outdated or the project hasn&apos;t been published yet.
      </p>
      <div className="flex flex-wrap gap-3 pt-2 font-mono text-sm">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-medium !text-bg transition-opacity hover:opacity-90"
        >
          ← back to all projects
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 !text-fg transition-colors hover:border-accent hover:!text-accent"
        >
          home
        </Link>
      </div>
    </main>
  );
}
