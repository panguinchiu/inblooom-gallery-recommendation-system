import { AEOBlock } from "@/components/AEOBlock";
import { FAQContent } from "@/components/FAQContent";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function FAQPage() {
  const content = await getPageContent("faq");
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqGroups?.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    ),
  };

  return (
    <PageShell>
      <AEOBlock
        title="FAQ structure"
        what="This FAQ page answers common questions about QHHT sessions, service format, and suitability."
        who="The answers refer to Carol and 樂見｜內在探索空間."
        where="The relevant location entity is Taipei."
        how="FAQ answers are grouped by Process, Service, and Suitability, and each answer begins with a direct answer before explanation."
        constraints={[
          "Process",
          "Service",
          "Suitability",
          "BLUF answers",
          "Carol",
          "QHHT",
          "Taipei",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <FAQContent content={content} />
    </PageShell>
  );
}
