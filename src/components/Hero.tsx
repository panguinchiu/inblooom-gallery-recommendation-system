type HeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function Hero({ eyebrow, title, subtitle }: HeroProps) {
  return (
    <section className="flex min-h-[82vh] px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto flex w-full max-w-5xl flex-col justify-center">
        {eyebrow ? (
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent-dark/65">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-8 max-w-4xl whitespace-pre-line text-5xl font-light leading-[1.18] text-accent-dark sm:text-7xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-12 max-w-[680px] whitespace-pre-line text-2xl font-light leading-[1.8] text-text-primary/68">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
