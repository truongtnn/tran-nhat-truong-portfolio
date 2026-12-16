import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section border-t border-[var(--border)]">
      <div className="page-wrap">
        <SectionHeading id="experience-heading" eyebrow="Experience" title="Work and education" />

        <ol className="space-y-8">
          {experiences.map((item, index) => (
            <li key={item.id} className="relative pl-6 sm:pl-8">
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-white"
              />
              {index < experiences.length - 1 ? (
                <span aria-hidden="true" className="absolute top-6 bottom-[-2rem] left-[5px] w-px bg-[var(--border)]" />
              ) : null}

              <article className="card p-5 sm:p-6">
                <p className="text-[length:var(--text-label)] font-semibold text-[var(--accent)]">
                  {item.kind === "education" ? "Education" : "Employment"}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text)]">{item.role}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {item.company} · {item.location}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.period}</p>

                <div className="mt-5 space-y-5">
                  {item.projects.map((project) => (
                    <div key={project.name} className="border-t border-[var(--border)] pt-5">
                      <h4 className="font-semibold text-[var(--text)]">{project.name}</h4>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {project.summary}
                        {project.team ? ` · ${project.team}` : ""} · {project.dates}
                      </p>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                      {project.stack.length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                          {project.stack.map((tech) => (
                            <li key={tech} className="badge">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
