import Image from "next/image";
import Link from "next/link";
import { type Project } from "@/lib/projects";
import { TechTag } from "./tech-tag";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-150 hover:-translate-y-0.5 hover:border-accent"
    >
      {project.thumbnail && (
        <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-bg">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-text-primary transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md border border-border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-text-muted">
            {project.category}
          </span>
        </div>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
          {project.techStack.length > 4 && (
            <span className="inline-flex items-center px-1 text-xs text-text-muted">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <span className="mt-5 inline-flex text-xs font-medium text-accent">
          Explore case study <span aria-hidden="true" className="ml-1">→</span>
        </span>
      </div>
    </Link>
  );
}
