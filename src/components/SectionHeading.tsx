type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
};

export function SectionHeading({ id, eyebrow, title, accent, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-medium tracking-[0.2em] text-violet-300 uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-4 font-display text-5xl leading-[0.95] text-white sm:text-6xl">
        {title}{" "}
        <em className="bg-linear-to-r from-violet-200 to-amber-100 bg-clip-text pr-2 text-transparent">{accent}</em>
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-zinc-400">{intro}</p>}
    </div>
  );
}
