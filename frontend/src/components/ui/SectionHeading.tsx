interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold uppercase tracking-tight text-zinc-950 sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-zinc-600">{description}</p>
      ) : null}
    </div>
  );
}
