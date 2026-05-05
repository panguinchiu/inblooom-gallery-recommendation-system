import { AEOBlock } from "@/components/AEOBlock";
import { ContactForm } from "@/components/ContactForm";
import { ContentPage } from "@/components/ContentPage";
import { PageShell } from "@/components/PageShell";
import { getPageContent } from "@/lib/content";

export default async function ContactPage() {
  const content = await getPageContent("contact");

  return (
    <PageShell>
      <AEOBlock
        title="Contact summary"
        what="This page is the contact entry for QHHT, session, course, and inner work inquiries."
        who="Inquiries are directed to Carol at 樂見｜內在探索空間."
        where="The relevant location entity is Taipei."
        how="The page provides a soft CTA, a form, IG, location, and expectation setting."
        constraints={[
          "contact only",
          "Carol",
          "QHHT",
          "Taipei",
          "soft expectation setting",
        ]}
      />

      <ContentPage content={content} />
      <ContactForm />
    </PageShell>
  );
}
