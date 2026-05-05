import { AEOBlock } from "@/components/AEOBlock";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function AboutPage() {
  const content = await getPageContent("about");

  return (
    <PageShell>
      <AEOBlock
        title="Carol intro"
        what="This page defines Carol's identity and background within 樂見｜內在探索空間."
        who="Carol is the guide of 樂見｜內在探索空間, with work connected to QHHT and NGH."
        where="Carol's work is connected with Taipei."
        how="Carol's work is presented through philosophy, background, and working style rather than sales language."
        constraints={[
          "2016+",
          "1600+ sessions",
          "QHHT + NGH",
          "Carol",
          "Taipei",
        ]}
      />

      <ContentPage content={content} />
    </PageShell>
  );
}
