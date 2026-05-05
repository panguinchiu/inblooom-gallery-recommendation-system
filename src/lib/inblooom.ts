import { patterns, type Pattern } from "@/lib/gallerySeed";

export type UserRole = "customer" | "team";

export type GalleryAnswers = {
  role: UserRole;
  email: string;
  projectName: string;
  productType: string;
  customProduct: string;
  usage: string;
  audiences: string[];
  styles: string[];
  avoidStyle: string;
  taiwanNeed: string;
  themes: string[];
  colors: string[];
  avoidColors: string;
  references: string[];
  referenceReasons: string[];
  notes: string;
};

export type Recommendation = {
  pattern: Pattern;
  score: number;
  effect: string;
  reasons: string[];
  proposalAngle: string;
};

export const productTypes = [
  "企業禮贈",
  "品牌聯名商品",
  "自有商品開發",
  "活動物料",
  "床包／寢具",
  "包袋",
  "制服／服飾",
  "包裝視覺",
];

export const usageOptions = [
  "企業禮贈品",
  "品牌聯名商品",
  "自有商品開發",
  "活動物料",
  "其他",
];

export const audienceOptions = [
  "大眾",
  "女性",
  "男性",
  "親子／家庭",
  "企業客戶",
  "觀光／海外客",
  "文青族群",
  "自然系",
];

export const styleOptions = [
  "溫柔療癒",
  "可愛",
  "時尚俐落",
  "自然樸實",
  "文化復古",
  "中性穩重",
  "設計文青",
  "歡愉氣氛",
  "優雅",
];

export const themeOptions = [
  "生態動物",
  "花植草葉",
  "大自然／山林",
  "海洋生物",
  "食物水果",
  "建築元素",
  "風景場景",
  "幾何抽象",
  "生活物件",
  "節慶主題",
  "品牌暢銷",
];

export const colorOptions = [
  "暖色系",
  "冷色系",
  "粉色系",
  "莫蘭迪",
  "深色系",
  "中性低彩",
];

export const defaultAnswers: GalleryAnswers = {
  role: "customer",
  email: "",
  projectName: "春季企業禮贈提案",
  productType: "包袋",
  customProduct: "",
  usage: "企業禮贈品",
  audiences: ["大眾", "觀光／海外客"],
  styles: ["文化復古", "設計文青"],
  avoidStyle: "",
  taiwanNeed: "希望有明確的台灣識別感",
  themes: ["台灣元素", "建築元素"],
  colors: ["暖色系", "冷色系"],
  avoidColors: "",
  references: ["0901-04", "0917"],
  referenceReasons: ["整體色調", "圖案的疏密與排列方式", "整體氛圍與感覺"],
  notes: "希望有正式提案感，但保留一點驚喜與文化溫度。",
};

const taiwanMap: Record<string, string> = {
  希望有明確的台灣識別感: "強烈",
  "有台灣品牌背景就好": "輕微",
  "不需要台灣元素": "無",
};

export function recommendPatterns(answers: GalleryAnswers, limit = 4): Recommendation[] {
  const negativeWords = `${answers.avoidStyle} ${answers.avoidColors}`.toLowerCase();
  const selectedReferences = patterns.filter((pattern) => answers.references.includes(pattern.code));
  const referenceTags = selectedReferences.flatMap((pattern) => [
    ...pattern.themes,
    ...pattern.styles,
    ...pattern.colors,
    pattern.density,
  ]);

  return patterns
    .map((pattern) => {
      const reasons: string[] = [];
      let score = 0;

      score += scoreMatches(pattern.audiences, answers.audiences, 2, reasons, "客群吻合");
      score += scoreMatches(pattern.styles, answers.styles, 3, reasons, "風格吻合");
      score += scoreMatches(pattern.themes, answers.themes, 3, reasons, "主題元素吻合");
      score += scoreMatches(pattern.colors, answers.colors, 2, reasons, "色彩方向吻合");
      score += scoreMatches([...pattern.themes, ...pattern.styles, ...pattern.colors], referenceTags, 1, reasons, "與參考圖相近");

      const taiwanTarget = taiwanMap[answers.taiwanNeed];
      if (taiwanTarget && pattern.taiwanStrength === taiwanTarget) {
        score += 2;
        reasons.push(`台灣元素強度為「${pattern.taiwanStrength}」`);
      }

      if (answers.productType.includes("床") && pattern.density !== "緊密") {
        score += 1;
        reasons.push("適合大面積鋪陳，不易造成壓迫");
      }

      if (answers.productType.includes("包") && pattern.brandFit !== "低") {
        score += 1;
        reasons.push("商品露出辨識度足夠");
      }

      if (pattern.brandFit === "高") {
        score += 1;
        reasons.push("品牌代表性高，適合作為商業首選");
      }

      if (pattern.recolorEase === "高" && answers.colors.length > 0) {
        score += 1;
        reasons.push("改色容易，方便配合品牌色");
      }

      const patternText = [
        pattern.name,
        ...pattern.themes,
        ...pattern.styles,
        ...pattern.colors,
        pattern.pitch,
      ]
        .join(" ")
        .toLowerCase();

      if (negativeWords && negativeWords.split(/\s|、|，|,|。/).some((word) => word && patternText.includes(word))) {
        score -= 3;
        reasons.push("已偵測到可能碰到排除偏好，建議業務複核");
      }

      return {
        pattern,
        score,
        effect: createRecommendationEffect(pattern),
        reasons: reasons.slice(0, 5),
        proposalAngle: createProposalAngle(answers, pattern),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function createRecommendationEffect(pattern: Pattern) {
  if (pattern.styles.includes("溫柔療癒") && pattern.styles.includes("可愛")) {
    return "溫馨活潑";
  }

  if (pattern.styles.includes("文化復古") && pattern.styles.includes("設計文青")) {
    return "文化設計感";
  }

  if (pattern.styles.includes("優雅")) {
    return "優雅耐看";
  }

  if (pattern.styles.includes("中性穩重")) {
    return "穩重質感";
  }

  if (pattern.styles.includes("歡愉氣氛")) {
    return "歡樂吸睛";
  }

  if (pattern.themes.includes("生態動物")) {
    return "自然親和";
  }

  return pattern.styles[0] || "推薦首選";
}

export function suggestCommercialTags(input: Pick<Pattern, "name" | "themes" | "styles" | "colors" | "audiences" | "pitch">) {
  const text = [input.name, input.pitch, ...input.themes, ...input.styles].join(" ");

  return {
    brandFit: text.match(/品牌|暢銷|經典|台灣|海棠|磁磚/) ? "高" : "中",
    themes: uniq([
      ...input.themes,
      text.match(/貓|狗|鹿|鳥|海洋/) ? "生態動物" : "",
      text.match(/花|樹|植物|欒/) ? "花植草葉" : "",
      text.match(/磁磚|鐵花窗|建築|大稻埕/) ? "建築元素" : "",
      text.match(/早餐|剉冰|食物/) ? "食物水果" : "",
    ]),
    styles: uniq([
      ...input.styles,
      text.match(/療癒|柔和|溫柔/) ? "溫柔療癒" : "",
      text.match(/復古|文化|民藝/) ? "文化復古" : "",
      text.match(/穩重|中性/) ? "中性穩重" : "",
    ]),
    colors: input.colors.length ? input.colors : ["暖色系", "冷色系"],
    audiences: input.audiences.length ? input.audiences : ["大眾", "中性"],
  };
}

export function createProposalAngle(answers: GalleryAnswers, pattern: Pattern) {
  const product = answers.customProduct || answers.productType;
  const project = answers.projectName || "品牌圖庫授權提案";

  return `${project}可用「${pattern.name}」建立${product}的第一眼記憶點：${pattern.pitch} 這款圖案能把授權費轉譯為可被內部理解的品牌辨識、商品差異化與社群話題素材。`;
}

export function buildInsightRows() {
  const groups = [...styleOptions, ...themeOptions].map((label) => {
    const count = patterns.filter((pattern) => [...pattern.styles, ...pattern.themes].includes(label)).length;
    const avgBrand =
      patterns
        .filter((pattern) => [...pattern.styles, ...pattern.themes].includes(label))
        .reduce((sum, pattern) => sum + (pattern.brandFit === "高" ? 3 : pattern.brandFit === "中" ? 2 : 1), 0) /
        Math.max(count, 1);

    return {
      label,
      count,
      commercialIndex: Math.round(avgBrand * 33),
    };
  });

  return groups.filter((row) => row.count > 0).sort((a, b) => b.count - a.count || b.commercialIndex - a.commercialIndex);
}

function scoreMatches(source: string[], target: string[], points: number, reasons: string[], label: string) {
  const matches = source.filter((item) => target.includes(item));
  if (matches.length) {
    reasons.push(`${label}：${matches.join("、")}`);
  }
  return matches.length * points;
}

function uniq(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}
