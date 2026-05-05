type SectionTextProps = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
};

export function SectionText({ eyebrow, title, children }: SectionTextProps) {
  return (
    <section className="flex min-h-[72vh] px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto flex w-full max-w-5xl flex-col justify-center">
        {eyebrow ? (
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-dark/55">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-4 max-w-[760px] text-4xl font-light leading-[1.35] text-accent-dark sm:text-6xl">
          {title}
        </h2>
        <div className="mt-12 max-w-[680px] whitespace-pre-line text-xl font-light leading-[2] text-text-primary/70">
          {children}
        </div>
      </div>
    </section>
  );
}
