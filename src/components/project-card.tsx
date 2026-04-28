import Link from "next/link";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <h3 className="text-xl font-semibold">{project.name}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-5 flex gap-4 text-sm">
        <Link href={project.githubUrl} className="text-primary hover:underline" target="_blank" rel="noreferrer">
          GitHub
        </Link>
        <Link href={project.liveUrl} className="text-primary hover:underline" target="_blank" rel="noreferrer">
          Live Demo
        </Link>
      </div>
    </article>
  );
}
