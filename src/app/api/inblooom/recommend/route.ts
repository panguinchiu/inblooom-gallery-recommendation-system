import { NextResponse } from "next/server";
import { defaultAnswers, recommendPatterns, type GalleryAnswers } from "@/lib/inblooom";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Partial<GalleryAnswers>;
  const answers: GalleryAnswers = { ...defaultAnswers, ...body };

  return NextResponse.json({
    answers,
    recommendations: recommendPatterns(answers),
    generatedAt: new Date().toISOString(),
  });
}
