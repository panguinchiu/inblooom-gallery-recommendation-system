import { redirect } from "next/navigation";
import { AdminEditor } from "@/components/admin/AdminEditor";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getPageContent, isPageSlug } from "@/lib/content";

export const dynamic = "force-dynamic";

type EditPageProps = {
  params: {
    page: string;
  };
};

export default async function EditPage({ params }: EditPageProps) {
  if (!isAdminAuthenticated()) {
    redirect("/admin");
  }

  if (!isPageSlug(params.page)) {
    redirect("/admin");
  }

  const content = await getPageContent(params.page);

  return <AdminEditor initialContent={content} />;
}
