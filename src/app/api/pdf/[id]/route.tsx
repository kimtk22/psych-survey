/**
 * GET /api/pdf/[id]
 * resultId(sessionId)로 SurveyResult 조회 후 PDF 생성하여 스트림 반환
 * 1) @react-pdf/renderer 시도, 2) 실패 시 pdf-lib로 대체 PDF 생성 (Next/React 번들 이슈 회피)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/infrastructure/prisma";
import { PDFDocument, rgb } from "pdf-lib";
import type { ResultReport } from "@/types/survey";

/** pdf-lib 기본 폰트는 ASCII만 안전. 한글 등은 제거하여 오류 방지 */
function asciiOnly(s: string, maxLen = 300): string {
  return Array.from(s)
    .filter((c) => c.charCodeAt(0) < 128)
    .join("")
    .slice(0, maxLen);
}

async function createFallbackPdf(report: ResultReport): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595, 842]);
  const { height } = page.getSize();
  let y = height - 50;
  const line = (text: string, size = 12) => {
    const safe = asciiOnly(text, 80);
    if (safe) page.drawText(safe, { x: 50, y, size, color: rgb(0, 0, 0) });
    y -= size + 4;
  };
  line("Psych Report", 18);
  line(`Session: ${report.id}`);
  line(`Total Score: ${Number(report.totalScore)}`);
  line("---");
  const summary = String(report.summaryInterpretation ?? "").trim();
  if (summary) line(asciiOnly(summary, 200), 10);
  const dims = Array.isArray(report.dimensions) ? report.dimensions : [];
  for (const d of dims) {
    const name = d && typeof d === "object" && "name" in d ? String((d as { name: string }).name) : "";
    const score = d && typeof d === "object" && "score" in d ? String((d as { score: number }).score) : "";
    if (name) line(`${asciiOnly(name)}: ${score}`);
  }
  return doc.save();
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!id) {
    return NextResponse.json({ error: "id가 필요합니다." }, { status: 400 });
  }

  const result = await prisma.surveyResult.findUnique({
    where: { sessionId: id },
  });

  if (!result) {
    return NextResponse.json({ error: "결과를 찾을 수 없습니다." }, { status: 404 });
  }

  const report: ResultReport = {
    id: result.sessionId,
    totalScore: Number(result.totalScore),
    dimensions: JSON.parse(result.dimensions) as ResultReport["dimensions"],
    summaryInterpretation: result.summaryInterpretation ?? "",
  };

  try {
    const body = await createFallbackPdf(report);
    return new NextResponse(body as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="psych-report-${id}.pdf"`,
        "Content-Length": String(body.length),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "PDF 생성 실패";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
