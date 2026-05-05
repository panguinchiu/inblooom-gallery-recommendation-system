import { Atmosphere } from "@/components/Atmosphere";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { SectionText } from "@/components/SectionText";
import type { PageContent } from "@/lib/content";

type ContentPageProps = {
  content: PageContent;
};

export function ContentPage({ content }: ContentPageProps) {
  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {content.sections.map((section, index) => (
        <div key={section.id}>
          {section.images.map((image, imageIndex) => (
            <Atmosphere
              align={imageIndex % 2 === 0 ? imageAlign(index) : "wide"}
              key={image}
              label={`${section.title} image`}
              src={image}
            />
          ))}
          {section.title || section.body ? (
            <SectionText title={section.title}>{section.body}</SectionText>
          ) : null}
        </div>
      ))}

      {content.cta ? (
        <CTA
          href={content.cta.href}
          label={content.cta.label}
          text={content.cta.text}
          title={content.cta.title}
        />
      ) : null}
    </>
  );
}

function imageAlign(index: number): "left" | "right" | "wide" {
  if (index % 3 === 1) {
    return "right";
  }

  if (index % 3 === 2) {
    return "left";
  }

  return "wide";
}
