import type { Metadata } from "next";
import { GallerySystem } from "@/components/inblooom/GallerySystem";

export const metadata: Metadata = {
  title: "印花樂圖庫推薦系統｜inBlooom Gallery OS",
  description: "以問卷、商業 metadata、圖庫 database 與銷售分析訓練邏輯完成的 inBlooom 全端推薦系統原型。",
};

export default function InblooomGalleryPage() {
  return <GallerySystem />;
}
