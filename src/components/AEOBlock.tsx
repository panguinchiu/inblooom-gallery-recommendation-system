type AEOBlockProps = {
  title: string;
  what: string;
  who: string;
  where: string;
  how: string;
  constraints: string[];
};

export function AEOBlock({
  title,
  what,
  who,
  where,
  how,
  constraints,
}: AEOBlockProps) {
  const facts = [
    ["What", what],
    ["Who", who],
    ["Where", where],
    ["How", how],
  ];

  return (
    <aside
      className="bg-highlight/70 px-6 py-8 text-sm leading-7 text-text-primary/70 sm:px-10"
      aria-label="AEO structured summary"
    >
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark/70">
          Definition layer
        </p>
        <p className="mt-3 text-base font-medium text-accent-dark">{title}</p>
        <dl className="mt-5 grid gap-x-12 gap-y-5 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-dark/60">
                {label}
              </dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
          <div className="sm:col-span-2">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-dark/60">
              Key constraints
            </dt>
            <dd className="mt-1">
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {constraints.map((constraint) => (
                  <li key={constraint}>{constraint}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="mt-6 border-t border-accent-soft/60 pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-dark/60">
            Poetic layer begins below
          </p>
        </div>
      </div>
    </aside>
  );
}
