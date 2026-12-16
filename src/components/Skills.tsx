import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section border-t border-[var(--border)]">
      <div className="page-wrap">
        <SectionHeading id="skills-heading" eyebrow="Skills" title="Technologies I use" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="card p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[var(--text)]">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={group.title}>
                {group.items.map((item) => (
                  <li key={item} className="badge">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
