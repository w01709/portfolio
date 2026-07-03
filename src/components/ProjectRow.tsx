import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border-b border-border py-5 transition-colors hover:bg-surface"
    >
      <div className="flex items-center justify-between gap-4 px-2">
        <div>
          <p className="font-mono text-xs text-accent-2">
            ~/projetos/{project.slug}
          </p>
          <h3 className="font-display text-lg font-medium">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.summary}</p>
        </div>
        <ArrowUpRight
          size={20}
          className="shrink-0 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
        />
      </div>
    </Link>
  );
}