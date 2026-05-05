"use client";

import { BarChart3, Download, Eye, LayoutDashboard, LockKeyhole, Sparkles, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { patterns } from "@/lib/gallerySeed";
import {
  audienceOptions,
  buildInsightRows,
  colorOptions,
  defaultAnswers,
  productTypes,
  recommendPatterns,
  styleOptions,
  suggestCommercialTags,
  themeOptions,
  usageOptions,
  type GalleryAnswers,
  type Recommendation,
  type UserRole,
} from "@/lib/inblooom";

const referenceReasons = ["主題內容", "整體色調", "線條與畫風", "圖案的疏密與排列方式", "整體氛圍與感覺"];
const tabs = ["客戶推薦", "圖庫後台", "分析訓練"] as const;

export function GallerySystem() {
  const [answers, setAnswers] = useState<GalleryAnswers>(defaultAnswers);
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("客戶推薦");
  const [selected, setSelected] = useState<string[]>(["0901-04", "0917"]);
  const [isExporting, setIsExporting] = useState(false);

  const recommendations = useMemo(() => recommendPatterns(answers), [answers]);
  const canSeeTeam = answers.role === "team";

  function update<K extends keyof GalleryAnswers>(key: K, value: GalleryAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  function toggleList(key: keyof GalleryAnswers, value: string, max?: number) {
    setAnswers((current) => {
      const list = current[key] as string[];
      const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
      return { ...current, [key]: max ? next.slice(-max) : next };
    });
  }

  function toggleSelected(code: string) {
    setSelected((current) => (current.includes(code) ? current.filter((item) => item !== code) : [...current, code]));
  }

  async function exportPpt() {
    setIsExporting(true);
    const response = await fetch("/api/inblooom/proposal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...answers, references: selected }),
    });
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${answers.projectName || "inblooom-gallery"}-proposal.pptx`;
    link.click();
    URL.revokeObjectURL(url);
    setIsExporting(false);
  }

  return (
    <div className="bg-[#fffaf1] text-[#1d2a28]">
      <Hero answers={answers} update={update} />

      <section className="border-y border-[#d7cec0] bg-[#f6ead9] px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <RoleButton role="customer" current={answers.role} onClick={() => update("role", "customer")} />
            <RoleButton role="team" current={answers.role} onClick={() => update("role", "team")} />
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeTab === tab ? "border-[#2f9298] bg-[#1f6f75] text-white" : "border-[#b8d6d4] bg-white/65 text-[#43524f]"
                } ${tab !== "客戶推薦" && !canSeeTeam ? "cursor-not-allowed opacity-45" : ""}`}
                disabled={tab !== "客戶推薦" && !canSeeTeam}
                key={tab}
                onClick={() => setActiveTab(tab)}
                type="button"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeTab === "客戶推薦" ? (
        <CustomerLayer
          answers={answers}
          recommendations={recommendations}
          selected={selected}
          onExport={exportPpt}
          onToggleList={toggleList}
          onToggleSelected={toggleSelected}
          onUpdate={update}
          isExporting={isExporting}
        />
      ) : null}

      {activeTab === "圖庫後台" && canSeeTeam ? <DatabaseLayer /> : null}
      {activeTab === "分析訓練" && canSeeTeam ? <TrainingLayer recommendations={recommendations} /> : null}
    </div>
  );
}

function Hero({
  answers,
  update,
}: {
  answers: GalleryAnswers;
  update: <K extends keyof GalleryAnswers>(key: K, value: GalleryAnswers[K]) => void;
}) {
  return (
    <section
      className="relative min-h-[86vh] overflow-hidden bg-cover bg-center px-5 py-8 text-white sm:px-10"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(24,38,34,.86), rgba(24,38,34,.54), rgba(24,38,34,.2)), url('/inblooom/patterns/0901-04.jpg')" }}
    >
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#fffaf1] to-transparent" />
      <div className="relative z-10 mx-auto flex min-h-[74vh] max-w-7xl flex-col justify-between gap-12">
        <header className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <a className="font-semibold tracking-[0.18em]" href="/">
            inBlooom Gallery OS
          </a>
          <span className="rounded-full border border-white/35 bg-white/12 px-4 py-2 backdrop-blur">私域圖庫 · 推薦 · 提案輸出</span>
        </header>
        <div className="max-w-3xl pb-10">
          <p className="mb-5 text-sm font-semibold tracking-[0.22em] text-[#ffd8b1]">印花樂圖庫推薦系統</p>
          <h1 className="text-5xl font-semibold leading-tight sm:text-7xl">找到命定的印花圖案</h1>
          <p className="mt-7 max-w-2xl text-lg leading-9 text-white/82">
            讓印花樂專業團隊推薦最適合您企劃的印花圖案
          </p>
          <div className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-[1fr_auto]">
            <input
              className="rounded-full border border-white/30 bg-white/88 px-5 py-4 text-[#1d2a28] outline-none placeholder:text-[#67736f]"
              onChange={(event) => update("email", event.target.value)}
              placeholder="輸入您的信箱，開始推薦 buyer@example.com"
              aria-label="輸入您的信箱，開始推薦 buyer@example.com"
              value={answers.email}
            />
            <a className="inline-flex items-center justify-center gap-2 rounded-full bg-[#79c7c9] px-6 py-4 font-semibold text-[#12383b]" href="#questionnaire">
              <Sparkles size={18} />
              開始推薦
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoleButton({ role, current, onClick }: { role: UserRole; current: UserRole; onClick: () => void }) {
  const active = role === current;
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${
        active ? "border-[#2f9298] bg-white text-[#1f6f75]" : "border-[#b8d6d4] text-[#65716e]"
      }`}
      onClick={onClick}
      type="button"
    >
      <LockKeyhole size={15} />
      {role === "customer" ? "客戶登入" : "團隊登入"}
    </button>
  );
}

function CustomerLayer({
  answers,
  recommendations,
  selected,
  onExport,
  onToggleList,
  onToggleSelected,
  onUpdate,
  isExporting,
}: {
  answers: GalleryAnswers;
  recommendations: Recommendation[];
  selected: string[];
  onExport: () => void;
  onToggleList: (key: keyof GalleryAnswers, value: string, max?: number) => void;
  onToggleSelected: (code: string) => void;
  onUpdate: <K extends keyof GalleryAnswers>(key: K, value: GalleryAnswers[K]) => void;
  isExporting: boolean;
}) {
  const lead = recommendations[0]?.pattern ?? patterns[0];

  return (
    <main className="px-4 py-12 sm:px-8" id="questionnaire">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)]">
        <section className="space-y-4">
          <Panel title="inBlooom 圖庫風格詢問單" icon={<Sparkles size={18} />}>
            <Field label="企劃名稱">
              <input className="input" onChange={(event) => onUpdate("projectName", event.target.value)} value={answers.projectName} />
            </Field>
            <Field label="產品或視覺專案">
              <div className="grid grid-cols-2 gap-2">
                {productTypes.map((item) => (
                  <Choice active={answers.productType === item} key={item} onClick={() => onUpdate("productType", item)}>
                    {item}
                  </Choice>
                ))}
              </div>
              <input
                className="input mt-3"
                onChange={(event) => onUpdate("customProduct", event.target.value)}
                placeholder="或自由輸入，例如：餐飲品牌中秋禮盒包裝"
                value={answers.customProduct}
              />
            </Field>
            <Field label="合作用途">
              <div className="flex flex-wrap gap-2">
                {usageOptions.map((item) => (
                  <Choice active={answers.usage === item} key={item} onClick={() => onUpdate("usage", item)}>
                    {item}
                  </Choice>
                ))}
              </div>
            </Field>
            <Field label="主要目標客群">
              <TagGrid options={audienceOptions} values={answers.audiences} onToggle={(item) => onToggleList("audiences", item)} />
            </Field>
            <Field label="希望給人的感覺，最多 3 個">
              <TagGrid options={styleOptions} values={answers.styles} onToggle={(item) => onToggleList("styles", item, 3)} />
            </Field>
            <Field label="主題與元素">
              <TagGrid options={themeOptions} values={answers.themes} onToggle={(item) => onToggleList("themes", item)} />
            </Field>
            <Field label="台灣元素需求">
              <div className="grid gap-2">
                {["希望有明確的台灣識別感", "有台灣品牌背景就好", "不需要台灣元素"].map((item) => (
                  <Choice active={answers.taiwanNeed === item} key={item} onClick={() => onUpdate("taiwanNeed", item)}>
                    {item}
                  </Choice>
                ))}
              </div>
            </Field>
            <Field label="色彩偏好">
              <TagGrid options={colorOptions} values={answers.colors} onToggle={(item) => onToggleList("colors", item)} />
            </Field>
            <Field label="不想要的感覺／顏色">
              <textarea className="input min-h-24" onChange={(event) => onUpdate("avoidStyle", event.target.value)} value={answers.avoidStyle} />
            </Field>
          </Panel>
        </section>

        <section className="space-y-5">
          <Panel title="推薦結果與商品想像" icon={<Eye size={18} />}>
            <ProductMockup pattern={lead.image} product={answers.customProduct || answers.productType} />
            <div className="grid gap-4 sm:grid-cols-2">
              {recommendations.map((item) => (
                <article className={`rounded-lg border bg-white p-3 ${selected.includes(item.pattern.code) ? "border-[#2f9298]" : "border-[#e1d8ca]"}`} key={item.pattern.code}>
                  <button className="block w-full text-left" onClick={() => onToggleSelected(item.pattern.code)} type="button">
                    <div className="relative aspect-square overflow-hidden rounded-md bg-[#efe7db]">
                      <Image alt={item.pattern.name} className="object-cover" fill sizes="(min-width: 1024px) 260px, 50vw" src={item.pattern.image} />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold text-[#1f6f75]">{item.pattern.name}</h3>
                      <span className="rounded-full bg-[#e5f6f5] px-3 py-1 text-xs font-semibold text-[#1f6f75]">{item.effect}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#5e6864]">{item.pattern.pitch}</p>
                    <p className="mt-3 text-xs leading-5 text-[#8a6c57]">{item.reasons.slice(0, 3).join(" · ")}</p>
                  </button>
                </article>
              ))}
            </div>
            <Field label="喜歡這些參考圖的原因">
              <TagGrid options={referenceReasons} values={answers.referenceReasons} onToggle={(item) => onToggleList("referenceReasons", item)} />
            </Field>
            <textarea
              className="input min-h-24"
              onChange={(event) => onUpdate("notes", event.target.value)}
              placeholder="其他補充、品牌禁忌、時程或內部提案需求"
              value={answers.notes}
            />
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f6f75] px-6 py-4 font-semibold text-white" disabled={isExporting} onClick={onExport} type="button">
              <Download size={18} />
              {isExporting ? "正在產出 PPT..." : "輸出推薦圖案企劃建議ppt"}
            </button>
          </Panel>
        </section>
      </div>
    </main>
  );
}

function ProductMockup({ pattern, product }: { pattern: string; product: string }) {
  return (
    <div className="grid gap-4 rounded-lg bg-[#edf5f2] p-4 sm:grid-cols-[1fr_0.85fr]">
      <div className="relative min-h-[330px] overflow-hidden rounded-md bg-[#f9f3e8]">
        <div
          className="absolute left-1/2 top-1/2 h-[250px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border-4 border-[#20332f] bg-repeat shadow-2xl"
          style={{ backgroundImage: `url(${pattern})`, backgroundSize: "150px" }}
        />
        <div className="absolute left-1/2 top-[19%] h-24 w-28 -translate-x-1/2 rounded-t-full border-4 border-b-0 border-[#20332f]" />
        <div className="absolute bottom-6 left-8 right-8 flex justify-between text-xs font-semibold tracking-[0.16em] text-[#20332f]/60">
          <span>LINE ART MOCKUP</span>
          <span>{product}</span>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-sm font-semibold tracking-[0.18em] text-[#2f9298]">完成品想像</p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-[#1f6f75]">把圖案先放上商品，客戶才會真的開始選。</h2>
        <p className="mt-5 leading-8 text-[#5d6863]">系統會把推薦印花即時合成到線稿商品上，協助業務把「授權圖案」轉成可想像、可比較、可內部呈報的企劃素材。</p>
      </div>
    </div>
  );
}

function DatabaseLayer() {
  const [draftName, setDraftName] = useState("新款島嶼花窗");
  const suggestion = suggestCommercialTags({
    name: draftName,
    themes: ["台灣元素", "建築元素"],
    styles: ["文化復古"],
    colors: ["暖色系"],
    audiences: ["大眾"],
    pitch: "以台灣街屋與花窗結構建立文化復古感，適合企業禮贈與觀光通路。",
  });

  return (
    <main className="px-4 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Panel title="後端＿圖庫 database 上架" icon={<UploadCloud size={18} />}>
          <Field label="圖案名稱">
            <input className="input" onChange={(event) => setDraftName(event.target.value)} value={draftName} />
          </Field>
          <div className="rounded-lg border border-dashed border-[#cbbba6] bg-[#fffaf1] p-6 text-center">
            <UploadCloud className="mx-auto text-[#2f9298]" />
            <p className="mt-3 font-semibold">上傳 500px 預覽圖、原始檔、授權規格</p>
            <p className="mt-2 text-sm text-[#69746f]">此原型先展示資料模型與自動標籤判斷，正式版可接 S3 / Vercel Blob / Airtable。</p>
          </div>
          <div className="rounded-lg bg-[#eef7f4] p-5">
            <p className="text-sm font-semibold text-[#2f9298]">自動商業推薦標籤</p>
            <TagSummary label="品牌代表性" values={[suggestion.brandFit]} />
            <TagSummary label="主題" values={suggestion.themes} />
            <TagSummary label="風格" values={suggestion.styles} />
            <TagSummary label="色系" values={suggestion.colors} />
            <TagSummary label="客群" values={suggestion.audiences} />
          </div>
        </Panel>
        <Panel title="標籤正確性快速判斷" icon={<LayoutDashboard size={18} />}>
          <div className="overflow-hidden rounded-lg border border-[#e1d8ca]">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#1f6f75] text-white">
                <tr>
                  <th className="px-4 py-3">圖案</th>
                  <th className="px-4 py-3">商業標籤</th>
                  <th className="px-4 py-3">系統檢查</th>
                  <th className="px-4 py-3">上架狀態</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eadfce] bg-white">
                {patterns.slice(0, 8).map((pattern) => (
                  <tr key={pattern.code}>
                    <td className="px-4 py-3 font-semibold">{pattern.name}</td>
                    <td className="px-4 py-3">{[...pattern.themes.slice(0, 2), ...pattern.styles.slice(0, 1)].join("、")}</td>
                    <td className="px-4 py-3 text-[#2f9298]">命名、客群、色系皆可解釋</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-[#e5f6f5] px-3 py-1 text-xs font-semibold text-[#1f6f75]">可上架</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </main>
  );
}

function TrainingLayer({ recommendations }: { recommendations: Recommendation[] }) {
  const rows = buildInsightRows().slice(0, 10);

  return (
    <main className="px-4 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Panel title="分析訓練層＿圖庫銷售分析" icon={<BarChart3 size={18} />}>
          <div className="space-y-4">
            {rows.map((row) => (
              <div key={row.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold">{row.label}</span>
                  <span>{row.count} 款 · 商業指數 {row.commercialIndex}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#eadfce]">
                  <div className="h-full rounded-full bg-[#2f9298]" style={{ width: `${Math.min(100, row.count * 18 + row.commercialIndex / 3)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="促成 2+ 幅選購的推薦策略" icon={<Sparkles size={18} />}>
          <div className="grid gap-4">
            {recommendations.map((item, index) => (
              <div className="flex gap-4 rounded-lg bg-white p-4" key={item.pattern.code}>
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md">
                  <Image alt={item.pattern.name} className="object-cover" fill sizes="80px" src={item.pattern.image} />
                </div>
                <div>
                  <p className="font-semibold text-[#1f6f75]">{index === 0 ? "主款" : index === 1 ? "副款" : "驚喜延伸款"}｜{item.pattern.name}</p>
                  <p className="mt-1 text-sm leading-6 text-[#66716c]">{item.proposalAngle}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </main>
  );
}

function Panel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-[#e1d8ca] bg-white/78 p-5 shadow-sm backdrop-blur sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e5f6f5] text-[#2f9298]">{icon}</span>
        <h2 className="text-xl font-semibold text-[#1f6f75]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mb-5 block">
      <span className="mb-2 block text-sm font-semibold text-[#52615c]">{label}</span>
      {children}
    </label>
  );
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      className={`rounded-lg border px-3 py-2 text-left text-sm transition ${active ? "border-[#2f9298] bg-[#e5f6f5] text-[#1f6f75]" : "border-[#b8d6d4] bg-white text-[#5f6c67]"}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function TagGrid({ options, values, onToggle }: { options: string[]; values: string[]; onToggle: (item: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((item) => (
        <button
          className={`rounded-full border px-3 py-2 text-sm ${values.includes(item) ? "border-[#2f9298] bg-[#1f6f75] text-white" : "border-[#b8d6d4] bg-white text-[#60706b]"}`}
          key={item}
          onClick={() => onToggle(item)}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function TagSummary({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-[#6a7974]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <span className="rounded-full bg-white px-3 py-1 text-sm text-[#1f6f75]" key={value}>
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}
