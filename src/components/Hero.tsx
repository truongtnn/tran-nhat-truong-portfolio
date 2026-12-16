import Button from "@/components/ui/Button";
import { profile } from "@/data/site";

const highlights = ["React", "TypeScript", "Next.js"];

export default function Hero() {
  return (
    <section id="hero" className="page-wrap scroll-mt-24 pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <div>
          <p className="text-[length:var(--text-meta)] font-medium text-[var(--text-secondary)]">Hello, I&apos;m</p>
          <h1 className="mt-3 text-[length:var(--text-hero)] font-semibold leading-[1.05] tracking-tight text-[var(--text)]">
            {profile.name}
          </h1>
          <p className="mt-4 text-[length:var(--text-subheading)] font-medium text-[var(--text)]">{profile.title}</p>
          <p className="mt-4 max-w-xl text-[0.975rem] leading-relaxed text-[var(--text-secondary)]">
            I build responsive web interfaces with React, TypeScript, and Next.js. My recent work includes trading
            products at NAVITECH AI and an internship on an insurance product at FPT Software.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Primary technologies">
            {highlights.map((skill) => (
              <li key={skill} className="badge">
                {skill}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#projects">View projects</Button>
            <Button href="#contact" variant="secondary">
              Contact me
            </Button>
          </div>
        </div>

        <aside className="card p-6">
          <p className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--success)]" />
            Open to frontend roles
          </p>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-[var(--muted)]">Location</dt>
              <dd className="mt-1 font-medium text-[var(--text)]">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Focus</dt>
              <dd className="mt-1 font-medium text-[var(--text)]">React, TypeScript, Next.js</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
