"use client";

import { useMemo, useState, useTransition } from "react";
import Image from "next/image";
import { saveContentAction } from "@/app/admin/actions";
import { ContactForm } from "@/components/ContactForm";
import { ContentPage } from "@/components/ContentPage";
import { FAQContent } from "@/components/FAQContent";
import type { PageContent } from "@/lib/content";

type AdminEditorProps = {
  initialContent: PageContent;
};

type DragState = {
  sectionIndex: number;
  imageIndex: number;
} | null;

const courseHelper = "這一頁不是課程銷售頁，而是讓人進入一種狀態";

export function AdminEditor({ initialContent }: AdminEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [message, setMessage] = useState("");
  const [dragState, setDragState] = useState<DragState>(null);
  const [isPending, startTransition] = useTransition();
  const isCourse = content.slug === "course";

  const preview = useMemo(() => {
    if (content.slug === "faq") {
      return <FAQContent content={content} />;
    }

    return (
      <>
        <ContentPage content={content} />
        {content.slug === "contact" ? <ContactForm /> : null}
      </>
    );
  }, [content]);

  function save() {
    setMessage("");
    startTransition(async () => {
      const result = await saveContentAction(content.slug, content);
      setMessage(result.message);
    });
  }

  function updateHero(field: keyof PageContent["hero"], value: string) {
    setContent((current) => ({
      ...current,
      hero: {
        ...current.hero,
        [field]: value,
      },
    }));
  }

  function updateSection(sectionIndex: number, field: "title" | "body", value: string) {
    setContent((current) => ({
      ...current,
      sections: current.sections.map((section, index) =>
        index === sectionIndex ? { ...section, [field]: value } : section,
      ),
    }));
  }

  function updateFAQ(
    groupIndex: number,
    itemIndex: number,
    field: "question" | "answer",
    value: string,
  ) {
    setContent((current) => ({
      ...current,
      faqGroups: current.faqGroups?.map((group, currentGroupIndex) =>
        currentGroupIndex === groupIndex
          ? {
              ...group,
              items: group.items.map((item, currentItemIndex) =>
                currentItemIndex === itemIndex ? { ...item, [field]: value } : item,
              ),
            }
          : group,
      ),
    }));
  }

  function updateCTA(field: "title" | "text" | "label", value: string) {
    setContent((current) => ({
      ...current,
      cta: current.cta
        ? {
            ...current.cta,
            [field]: value,
          }
        : current.cta,
    }));
  }

  async function uploadImage(sectionIndex: number, file: File) {
    const section = content.sections[sectionIndex];

    if (!section || section.images.length >= 3) {
      setMessage("每個區塊最多只能放 3 張圖片。");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/admin/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      setMessage("圖片上傳失敗，請確認檔案格式。");
      return;
    }

    const data = (await response.json()) as { url: string };

    setContent((current) => ({
      ...current,
      sections: current.sections.map((currentSection, index) =>
        index === sectionIndex
          ? { ...currentSection, images: [...currentSection.images, data.url] }
          : currentSection,
      ),
    }));
  }

  function removeImage(sectionIndex: number, imageIndex: number) {
    setContent((current) => ({
      ...current,
      sections: current.sections.map((section, index) =>
        index === sectionIndex
          ? {
              ...section,
              images: section.images.filter((_, currentImageIndex) => currentImageIndex !== imageIndex),
            }
          : section,
      ),
    }));
  }

  function reorderImage(targetSectionIndex: number, targetImageIndex: number) {
    if (!dragState || dragState.sectionIndex !== targetSectionIndex) {
      return;
    }

    setContent((current) => ({
      ...current,
      sections: current.sections.map((section, sectionIndex) => {
        if (sectionIndex !== targetSectionIndex) {
          return section;
        }

        const images = [...section.images];
        const [moved] = images.splice(dragState.imageIndex, 1);
        images.splice(targetImageIndex, 0, moved);
        return { ...section, images };
      }),
    }));
    setDragState(null);
  }

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary">
      <div className="grid min-h-screen lg:grid-cols-[minmax(420px,48%)_1fr]">
        <section className="border-r border-accent-soft px-6 py-10 sm:px-10">
          <div className="sticky top-0 z-10 -mx-6 bg-bg-primary/95 px-6 pb-8 pt-2 backdrop-blur sm:-mx-10 sm:px-10">
            <a
              className="text-xs tracking-[0.14em] text-text-primary/55 hover:text-accent-dark"
              href="/admin"
            >
              返回管理頁
            </a>
            <h1 className="mt-6 text-4xl font-light leading-tight text-accent-dark">
              {content.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-text-primary/58">
              只能改文字與圖片。不能新增、刪除或移動區塊，也不能改 AEO 結構與版型。
            </p>
          </div>

          <div className="grid gap-16 pb-40">
            <EditorGroup
              helper="這段文字會是使用者第一眼看到的內容，請維持簡短與留白"
              title="Hero Text"
            >
              <TextField
                helper="小字標籤，建議維持簡短。"
                label="上方小標"
                onChange={(value) => updateHero("eyebrow", value)}
                value={content.hero.eyebrow}
              />
              <TextField
                helper="首頁主標。保留原本的換行方式，這會影響頁面的閱讀節奏。"
                label="主標"
                onChange={(value) => updateHero("title", value)}
                rows={5}
                value={content.hero.title}
              />
              <TextField
                helper="副標可以留空。請維持慢、安靜、留白的語氣。"
                label="副標"
                onChange={(value) => updateHero("subtitle", value)}
                rows={4}
                value={content.hero.subtitle}
              />
            </EditorGroup>

            {content.sections.map((section, sectionIndex) => (
              <EditorGroup
                helper={isCourse ? courseHelper : "建議不要改寫語氣，只微調字句即可"}
                key={section.id}
                title={section.title || section.id}
              >
                <TextField
                  helper="區塊標題會影響閱讀節奏；請避免改成廣告式標語。"
                  label="區塊標題"
                  onChange={(value) => updateSection(sectionIndex, "title", value)}
                  value={section.title}
                />
                <TextField
                  helper="保留原本的換行方式，這會影響頁面的閱讀節奏。"
                  label="文字內容"
                  onChange={(value) => updateSection(sectionIndex, "body", value)}
                  rows={7}
                  value={section.body}
                />
                <ImageField
                  dragState={dragState}
                  helper="建議使用簡單、安靜的畫面，避免商業感過重的圖片。每個區塊最多 3 張，可拖曳圖片調整順序。"
                  images={section.images}
                  label="圖片"
                  onDragStart={(imageIndex) => setDragState({ sectionIndex, imageIndex })}
                  onDrop={(imageIndex) => reorderImage(sectionIndex, imageIndex)}
                  onRemove={(imageIndex) => removeImage(sectionIndex, imageIndex)}
                  onUpload={(file) => uploadImage(sectionIndex, file)}
                />
              </EditorGroup>
            ))}

            {content.faqGroups?.map((group, groupIndex) => (
              <EditorGroup
                helper="FAQ 結構已鎖定，只能調整既有問題與回答。"
                key={group.category}
                title={`FAQ｜${group.category}`}
              >
                {group.items.map((item, itemIndex) => (
                  <div className="grid gap-5 border-t border-accent-soft/70 pt-6" key={item.question}>
                    <TextField
                      helper="問題請保持清楚，不要改成標題式文案。"
                      label="問題"
                      onChange={(value) => updateFAQ(groupIndex, itemIndex, "question", value)}
                      value={item.question}
                    />
                    <TextField
                      helper="第一句請直接回答問題（例如：不會、可以、需要）。"
                      label="回答"
                      onChange={(value) => updateFAQ(groupIndex, itemIndex, "answer", value)}
                      rows={6}
                      value={item.answer}
                    />
                  </div>
                ))}
              </EditorGroup>
            ))}

            {content.cta ? (
              <EditorGroup
                helper="CTA 要保持柔和，只邀請聯絡，不製造急迫感。"
                title="CTA"
              >
                <TextField
                  helper="短句即可，不要使用強銷語氣。"
                  label="CTA 標題"
                  onChange={(value) => updateCTA("title", value)}
                  value={content.cta.title}
                />
                <TextField
                  helper="保留換行，讓語氣有空氣。"
                  label="CTA 文字"
                  onChange={(value) => updateCTA("text", value)}
                  rows={4}
                  value={content.cta.text}
                />
                <TextField
                  helper="按鈕文字請簡短、安靜。"
                  label="CTA 連結文字"
                  onChange={(value) => updateCTA("label", value)}
                  value={content.cta.label}
                />
              </EditorGroup>
            ) : null}
          </div>

          <div className="fixed bottom-0 left-0 right-0 border-t border-accent-soft bg-bg-primary/95 px-6 py-5 backdrop-blur lg:right-auto lg:w-[48%] sm:px-10">
            <p className="mb-4 text-xs leading-6 text-text-primary/52">
              儲存會覆蓋目前 JSON，並自動保留最近三份版本。AEOBlock 不會被儲存或修改。
            </p>
            <button
              className="border-b border-accent-dark pb-2 text-sm tracking-[0.16em] text-accent-dark disabled:opacity-40"
              disabled={isPending}
              onClick={save}
              type="button"
            >
              {isPending ? "儲存中" : "儲存"}
            </button>
            {message ? (
              <span className="ml-5 text-sm text-text-primary/60">{message}</span>
            ) : null}
          </div>
        </section>

        <aside className="hidden max-h-screen overflow-auto bg-bg-primary lg:block">
          <div className="sticky top-0 z-10 border-b border-accent-soft bg-bg-primary/95 px-8 py-5 backdrop-blur">
            <p className="text-xs tracking-[0.16em] text-text-primary/52">
              READ-ONLY PREVIEW · AEO HIDDEN IN ADMIN
            </p>
          </div>
          <div className="origin-top scale-[0.72] pb-32 [width:138.888%]">
            {preview}
          </div>
        </aside>
      </div>
    </main>
  );
}

function EditorGroup({
  title,
  helper,
  children,
}: {
  title: string;
  helper: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-7">
      <div>
        <h2 className="text-2xl font-light text-accent-dark">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-text-primary/55">{helper}</p>
      </div>
      {children}
    </section>
  );
}

function TextField({
  label,
  helper,
  value,
  rows = 2,
  onChange,
}: {
  label: string;
  helper: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-3">
      <span className="text-sm tracking-[0.08em] text-text-primary/64">{label}</span>
      <textarea
        className="resize-y border border-accent-soft bg-bg-primary px-4 py-3 text-base leading-8 outline-none focus:border-accent-dark"
        onChange={(event) => onChange(event.target.value)}
        rows={rows}
        value={value}
      />
      <span className="text-xs leading-6 text-text-primary/48">{helper}</span>
    </label>
  );
}

function ImageField({
  label,
  helper,
  images,
  dragState,
  onUpload,
  onRemove,
  onDragStart,
  onDrop,
}: {
  label: string;
  helper: string;
  images: string[];
  dragState: DragState;
  onUpload: (file: File) => void;
  onRemove: (imageIndex: number) => void;
  onDragStart: (imageIndex: number) => void;
  onDrop: (imageIndex: number) => void;
}) {
  return (
    <div className="grid gap-3">
      <p className="text-sm tracking-[0.08em] text-text-primary/64">{label}</p>
      <div className="grid gap-3">
        {images.map((image, imageIndex) => (
          <div
            className="flex items-center gap-4 border border-accent-soft bg-highlight/35 p-3"
            draggable
            key={image}
            onDragOver={(event) => event.preventDefault()}
            onDragStart={() => onDragStart(imageIndex)}
            onDrop={() => onDrop(imageIndex)}
          >
            <Image
              alt=""
              className="h-16 w-24 object-cover"
              height={64}
              src={image}
              width={96}
            />
            <span className="min-w-0 flex-1 truncate text-xs text-text-primary/55">
              {dragState ? "拖曳後放開即可調整順序" : image}
            </span>
            <button
              className="text-xs tracking-[0.12em] text-accent-dark"
              onClick={() => onRemove(imageIndex)}
              type="button"
            >
              移除
            </button>
          </div>
        ))}
      </div>
      <input
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        disabled={images.length >= 3}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            onUpload(file);
          }
          event.target.value = "";
        }}
        type="file"
      />
      <span className="text-xs leading-6 text-text-primary/48">{helper}</span>
    </div>
  );
}
