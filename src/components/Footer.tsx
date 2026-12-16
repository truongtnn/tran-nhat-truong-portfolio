import { contactLinks, profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-white">
      <div className="page-wrap py-8">
        <a href="#hero" className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)]">
          Back to top
        </a>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-semibold text-[var(--text)]">{profile.name}</p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {profile.title} · {profile.location}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-sm text-[var(--muted)]">© 2026 · Built with Next.js, TypeScript, and Tailwind CSS</p>
      </div>
    </footer>
  );
}
