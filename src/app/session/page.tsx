import { AEOBlock } from "@/components/AEOBlock";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function SessionPage() {
  const content = await getPageContent("session");

  return (
    <PageShell>
      <AEOBlock
        title="Session format"
        what="This page describes the QHHT session format with Carol."
        who="The session is guided by Carol through 樂見｜內在探索空間."
        where="Sessions are held in Taipei."
        how="A session follows a 5-step process and includes reassurance before the soft contact step."
        constraints={["4-6 hours", "Taipei", "in-person only", "QHHT", "Carol"]}
      />

      <ContentPage content={content} />
    </PageShell>
  );
}
