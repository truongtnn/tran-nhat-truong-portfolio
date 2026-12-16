type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
};

export default function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-8 md:mb-10">
      <p className="text-[length:var(--text-label)] font-semibold text-[var(--accent)]">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2 text-[length:var(--text-section)] font-semibold leading-tight tracking-tight text-[var(--text)]"
      >
        {title}
      </h2>
    </div>
  );
}
