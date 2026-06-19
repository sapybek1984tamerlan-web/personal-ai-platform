type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf dark:text-mint">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black text-ink dark:text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-ink/70 dark:text-white/70">{description}</p>
    </div>
  );
}
