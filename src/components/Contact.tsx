import CopyEmailButton from "@/components/CopyEmailButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { contactLinks, profile } from "@/data/site";

const facts = [
  { label: "Location", value: profile.location },
  { label: "Date of birth", value: profile.birthday },
  { label: "Education", value: profile.education },
  { label: "English", value: profile.english },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section border-t border-[var(--border)]">
      <div className="page-wrap">
        <SectionHeading id="contact-heading" eyebrow="Contact" title="Open to frontend roles" />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <p className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--success)]" />
              Open to Frontend Developer roles
            </p>
            <p className="mt-4 text-[0.975rem] leading-relaxed text-[var(--text-secondary)]">
              I am looking for frontend work with React and TypeScript. Email is the most direct way to reach me.
            </p>
            <div className="mt-6">
              <CopyEmailButton />
            </div>

            <dl className="mt-8 space-y-3 border-t border-[var(--border)] pt-6 text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3">
                  <dt className="text-[var(--muted)]">{fact.label}</dt>
                  <dd className="font-medium text-[var(--text)]">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="flex flex-col gap-3">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="card flex items-center justify-between gap-4 px-5 py-4 hover:border-[var(--border-strong)]"
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <span>
                    <span className="block text-sm font-semibold text-[var(--text)]">{link.label}</span>
                    <span className="mt-1 block text-sm break-all text-[var(--muted)]">{link.value}</span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
