import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

const groups = [
  {
    title: "Company projects",
    description: "Work delivered for employers. Source code is private, so these cards do not link to repositories.",
    items: projects.filter((project) => project.kind === "company"),
  },
  {
    title: "Personal projects",
    description: "Work I built independently.",
    items: projects.filter((project) => project.kind === "personal"),
  },
];

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section border-t border-[var(--border)]">
      <div className="page-wrap">
        <SectionHeading id="projects-heading" eyebrow="Projects" title="Selected work" />

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[length:var(--text-subheading)] font-semibold text-[var(--text)]">{group.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">{group.description}</p>
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {group.items.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
