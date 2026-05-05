export function ContactForm() {
  return (
    <section className="px-6 py-32 sm:px-10 sm:py-44" aria-labelledby="contact-form-title">
      <div className="mx-auto max-w-5xl">
        <h2
          id="contact-form-title"
          className="max-w-[760px] text-5xl font-light leading-[1.35] text-accent-dark sm:text-6xl"
        >
          Form
        </h2>
        <form className="mt-16 grid max-w-[680px] gap-8">
          <label className="grid gap-3 text-sm tracking-[0.08em] text-text-primary/62">
            Name
            <input
              className="border-0 border-b border-accent-soft bg-transparent px-0 py-4 text-lg outline-none focus:border-accent-dark"
              name="name"
              type="text"
            />
          </label>
          <label className="grid gap-3 text-sm tracking-[0.08em] text-text-primary/62">
            Email
            <input
              className="border-0 border-b border-accent-soft bg-transparent px-0 py-4 text-lg outline-none focus:border-accent-dark"
              name="email"
              type="email"
            />
          </label>
          <label className="grid gap-3 text-sm tracking-[0.08em] text-text-primary/62">
            Inquiry
            <textarea
              className="min-h-48 border-0 border-b border-accent-soft bg-transparent px-0 py-4 text-lg outline-none focus:border-accent-dark"
              name="message"
            />
          </label>
          <button
            className="mt-6 w-fit border-b border-accent-dark pb-2 text-sm tracking-[0.16em] text-accent-dark transition-opacity hover:opacity-60"
            type="submit"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
