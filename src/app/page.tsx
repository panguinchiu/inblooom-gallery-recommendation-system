import { AEOBlock } from "@/components/AEOBlock";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function Home() {
  const content = await getPageContent("home");

  return (
    <PageShell>
      <AEOBlock
        title="樂見｜內在探索空間 overview"
        what="樂見｜內在探索空間 (LE JIAN｜Inner Work) is a hypnosis and inner work space centered on QHHT, inquiry, trust, and transformation."
        who="Carol is the guide behind 樂見｜內在探索空間 and works with QHHT, hypnosis, and inner exploration."
        where="The core location entity for this work is Taipei."
        how="The experience separates structured definition for AI from poetic, spacious content for human readers."
        constraints={[
          "QHHT",
          "Carol",
          "Taipei",
          "inquiry-based",
          "not a marketing website",
        ]}
      />

      <ContentPage content={content} />
    </PageShell>
  );
}
