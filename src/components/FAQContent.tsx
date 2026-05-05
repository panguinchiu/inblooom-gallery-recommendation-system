import { Atmosphere } from "@/components/Atmosphere";
import { Hero } from "@/components/Hero";
import type { PageContent } from "@/lib/content";

type FAQContentProps = {
  content: PageContent;
};

export function FAQContent({ content }: FAQContentProps) {
  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {content.sections.flatMap((section) =>
        section.images.map((image) => (
          <Atmosphere
            align="left"
            key={`${section.id}-${image}`}
            label={`${section.title} image`}
            src={image}
          />
        )),
      )}

      <section className="px-6 py-32 sm:px-10 sm:py-44">
        <div className="mx-auto grid max-w-5xl gap-32">
          {content.faqGroups?.map((group) => (
            <section aria-labelledby={`${group.category}-title`} key={group.category}>
              <h2
                id={`${group.category}-title`}
                className="text-5xl font-light text-accent-dark sm:text-6xl"
              >
                {group.category}
              </h2>
              <div className="mt-16 grid max-w-[760px] gap-14">
                {group.items.map((item) => (
                  <article
                    className="border-t border-accent-soft/70 pt-8"
                    key={item.question}
                  >
                    <h3 className="text-2xl font-light text-text-primary">
                      {item.question}
                    </h3>
                    <p className="mt-6 whitespace-pre-line text-lg font-light leading-9 text-text-primary/68">
                      {item.answer}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
