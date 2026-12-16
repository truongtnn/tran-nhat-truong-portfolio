import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/site";

const highlights = [
  {
    label: "NAVITECH AI",
    detail: "Front-End Developer · May 2025 – September 2026",
  },
  {
    label: "FPT Software",
    detail: "Intern Front-End Developer · December 2024 – March 2025",
  },
  {
    label: "FPT Education",
    detail: "Associate's Degree, Software Development · GPA 3.15 / 4.0",
  },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section border-t border-[var(--border)]">
      <div className="page-wrap">
        <SectionHeading id="about-heading" eyebrow="About" title="Frontend development" />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:gap-8">
          <div className="card p-6 sm:p-8">
            <div className="space-y-4 text-[0.975rem] leading-relaxed text-[var(--text-secondary)]">
              <p>
                I am a frontend developer working with React, TypeScript, and Next.js. At NAVITECH AI, from May 2025
                to September 2026, I contributed to FxNexus, Nexa Exchange, and the company marketing site. At FPT
                Software, from December 2024 to March 2025, I interned on Smart Business Rule, an insurance
                decision-automation product.
              </p>
              <p>
                I build responsive screens, connect them to REST APIs, and keep shared components consistent. I work
                in Agile teams and use Tailwind CSS, Ant Design, and TanStack Query.
              </p>
            </div>

            <ul className="mt-8 space-y-4 border-t border-[var(--border)] pt-6">
              {highlights.map((item) => (
                <li key={item.label}>
                  <p className="font-semibold text-[var(--text)]">{item.label}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <aside className="card h-fit p-6">
            <h3 className="text-sm font-semibold text-[var(--text)]">Background</h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-[var(--muted)]">Location</dt>
                <dd className="mt-1 font-medium text-[var(--text)]">{profile.location}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Vietnamese</dt>
                <dd className="mt-1 font-medium text-[var(--text)]">Native</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">English</dt>
                <dd className="mt-1 font-medium text-[var(--text)]">{profile.english}</dd>
              </div>
              <div>
                <dt className="text-[var(--muted)]">Education</dt>
                <dd className="mt-1 font-medium text-[var(--text)]">{profile.education}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
