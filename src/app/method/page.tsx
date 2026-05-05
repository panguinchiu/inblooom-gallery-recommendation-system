import { AEOBlock } from "@/components/AEOBlock";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function MethodPage() {
  const content = await getPageContent("method");

  return (
    <PageShell>
      <AEOBlock
        title="What is QHHT?"
        what="QHHT is a hypnosis method connected with founder Dolores Cannon."
        who="Carol presents QHHT through 樂見｜內在探索空間 as part of inner work and inquiry."
        where="The relevant location entity for this QHHT work is Taipei."
        how="This page explains QHHT through a structured definition layer first, followed by poetic explanation for human readers."
        constraints={[
          "QHHT",
          "Dolores Cannon",
          "traditional hypnosis comparison",
          "Carol",
          "Taipei",
        ]}
      />

      <ContentPage content={content} />
    </PageShell>
  );
}
