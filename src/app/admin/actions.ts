"use server";

import { redirect } from "next/navigation";
import {
  clearAdminSession,
  isAdminAuthenticated,
  setAdminSession,
  verifyPassword,
} from "@/lib/adminAuth";
import {
  isPageSlug,
  type PageContent,
  type PageSlug,
  savePageContent,
} from "@/lib/content";

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") || "");

  if (!verifyPassword(password)) {
    redirect("/admin?error=1");
  }

  setAdminSession();
  redirect("/admin");
}

export async function logoutAction() {
  clearAdminSession();
  redirect("/admin");
}

export async function saveContentAction(slug: PageSlug, content: PageContent) {
  if (!isAdminAuthenticated()) {
    return { ok: false, message: "登入狀態已失效，請重新登入。" };
  }

  if (!isPageSlug(slug) || slug !== content.slug) {
    return { ok: false, message: "頁面資料不一致，未儲存。" };
  }

  await savePageContent(slug, content);
  return { ok: true, message: "已儲存。內容會覆蓋原本版本，並保留最近三份備份。" };
}
