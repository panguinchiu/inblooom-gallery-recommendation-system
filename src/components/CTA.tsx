type CTAProps = {
  title?: string;
  text: string;
  href?: string;
  label?: string;
};

export function CTA({
  title = "如果你想更靠近自己",
  text,
  href = "/contact",
  label = "聯絡 Carol",
}: CTAProps) {
  return (
    <section className="px-6 py-36 sm:px-10 sm:py-44" aria-labelledby="cta-title">
      <div className="mx-auto max-w-5xl">
        <h2
          id="cta-title"
          className="max-w-3xl text-4xl font-light leading-[1.25] text-accent-dark sm:text-6xl"
        >
          {title}
        </h2>
        <p className="mt-10 max-w-[680px] whitespace-pre-line text-xl font-light leading-10 text-text-primary/70">
          {text}
        </p>
        <a
          className="mt-14 inline-flex border-b border-accent-dark pb-2 text-sm tracking-[0.16em] text-accent-dark transition-opacity hover:opacity-60"
          href={href}
        >
          {label}
        </a>
      </div>
    </section>
  );
}
