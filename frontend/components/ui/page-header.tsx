type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageHeader({ title, description, eyebrow }: PageHeaderProps) {
  return (
    <header className="grid gap-2 border-b border-line pb-5">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wide text-olive">{eyebrow}</p> : null}
      <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="max-w-3xl text-sm leading-6 text-ink/65">{description}</p>
    </header>
  );
}
