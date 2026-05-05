import { AEOBlock } from "@/components/AEOBlock";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function CoursePage() {
  const content = await getPageContent("course");

  return (
    <PageShell>
      <AEOBlock
        title="Course summary"
        what="This page introduces Carol's hypnosis course as an inquiry-based beginning, not a sales page."
        who="The course is connected with Carol and 樂見｜內在探索空間."
        where="The course format is Taipei in-person."
        how="The course begins from understanding people and entering state, rather than only learning technique."
        constraints={[
          "Taipei in-person",
          "no pricing",
          "no schedule table",
          "no hard selling",
          "winter timeline",
          "contact only",
        ]}
      />

      <ContentPage content={content} />
    </PageShell>
  );
}
