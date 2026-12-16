import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const links = project.links ?? [];

  return (
    <article className="card flex h-full flex-col p-5 sm:p-6">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1200}
          height={675}
          className="mb-5 h-44 w-full rounded-lg object-cover"
        />
      ) : null}

      <p className="text-[length:var(--text-label)] font-semibold text-[var(--accent)]">{project.category}</p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)]">{project.name}</h3>
      <p className="mt-1 text-[length:var(--text-meta)] text-[var(--muted)]">
        {project.organization}
        {project.period ? ` · ${project.period}` : ""}
      </p>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

      <h4 className="mt-5 text-sm font-semibold text-[var(--text)]">Responsibilities</h4>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
        {project.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
        {project.stack.map((tech) => (
          <li key={tech} className="badge">
            {tech}
          </li>
        ))}
      </ul>

      {links.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:text-[var(--accent-hover)] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
