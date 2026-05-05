import path from "node:path";
import pptxgen from "pptxgenjs";
import { NextResponse } from "next/server";
import { defaultAnswers, recommendPatterns, type GalleryAnswers } from "@/lib/inblooom";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Partial<GalleryAnswers>;
  const answers: GalleryAnswers = { ...defaultAnswers, ...body };
  const recommendations = recommendPatterns(answers);

  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "inBlooom Gallery Recommendation System";
  pptx.subject = "圖庫授權推薦提案";
  pptx.title = `${answers.projectName || "inBlooom"} 圖庫授權提案`;
  pptx.company = "inBlooom";
  pptx.theme = {
    headFontFace: "Microsoft JhengHei",
    bodyFontFace: "Microsoft JhengHei",
  };

  const cover = pptx.addSlide();
  cover.background = { color: "F4EFE6" };
  cover.addText("inBlooom 圖庫授權提案", {
    x: 0.65,
    y: 0.55,
    w: 7.2,
    h: 0.5,
    fontFace: "Microsoft JhengHei",
    fontSize: 15,
    color: "2F5C50",
    bold: true,
  });
  cover.addText(answers.projectName || "未命名企劃", {
    x: 0.65,
    y: 1.35,
    w: 8.5,
    h: 1.35,
    fontFace: "Microsoft JhengHei",
    fontSize: 38,
    bold: true,
    color: "1D2A28",
    breakLine: false,
    fit: "shrink",
  });
  cover.addText(`產品／視覺專案：${answers.customProduct || answers.productType}\n用途：${answers.usage}\n目標客群：${answers.audiences.join("、")}`, {
    x: 0.68,
    y: 3.1,
    w: 5.7,
    h: 1.2,
    fontFace: "Microsoft JhengHei",
    fontSize: 17,
    color: "40524E",
    breakLine: false,
    fit: "shrink",
  });
  cover.addShape(pptx.ShapeType.rect, { x: 8.8, y: 0, w: 4.55, h: 7.5, fill: { color: "D8B59E" }, line: { color: "D8B59E" } });
  cover.addText("推薦目標\n至少選購 2 幅作為主副款，\n第 3-4 幅作為季節、通路或限定驚喜款。", {
    x: 8.95,
    y: 4.65,
    w: 3.75,
    h: 1.3,
    fontFace: "Microsoft JhengHei",
    fontSize: 18,
    bold: true,
    color: "FFFFFF",
    fit: "shrink",
  });

  recommendations.forEach((item, index) => {
    const slide = pptx.addSlide();
    slide.background = { color: index % 2 === 0 ? "FFFDF8" : "F2F7F5" };
    const imgPath = path.join(process.cwd(), "public", item.pattern.image);

    slide.addText(`${index + 1}. ${item.pattern.name}｜${item.pattern.code}`, {
      x: 0.55,
      y: 0.38,
      w: 7.2,
      h: 0.55,
      fontFace: "Microsoft JhengHei",
      fontSize: 25,
      bold: true,
      color: "1F3F3A",
      fit: "shrink",
    });
    slide.addImage({ path: imgPath, x: 0.65, y: 1.35, w: 4.55, h: 4.55 });
    slide.addShape(pptx.ShapeType.roundRect, { x: 5.65, y: 1.25, w: 6.9, h: 4.75, fill: { color: "FFFFFF", transparency: 8 }, line: { color: "D6E0DC" } });
    slide.addText(item.proposalAngle, {
      x: 6.08,
      y: 1.72,
      w: 6.0,
      h: 1.65,
      fontFace: "Microsoft JhengHei",
      fontSize: 16,
      color: "24312F",
      fit: "shrink",
      breakLine: false,
    });
    slide.addText(`提案語言：預期創造商品辨識、社群話題、通路陳列差異。\n授權規範可轉為：主視覺款、延伸副款、限定驚喜款。`, {
      x: 6.08,
      y: 4.08,
      w: 5.95,
      h: 1.0,
      fontFace: "Microsoft JhengHei",
      fontSize: 14,
      color: "51605C",
      fit: "shrink",
    });
  });

  const buffer = (await pptx.write({ outputType: "nodebuffer" })) as Buffer;

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": `attachment; filename="inblooom-gallery-proposal.pptx"`,
    },
  });
}
