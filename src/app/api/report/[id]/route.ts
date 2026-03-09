/**
 * GET /api/report/[id]
 * resultId(또는 sessionId)로 SurveyResult 조회 후 ResultReport 형태로 JSON 반환
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/infrastructure/prisma";
import type { ResultReport } from "@/types/survey";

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

  const dimensions = JSON.parse(result.dimensions) as ResultReport["dimensions"];
  const report: ResultReport = {
    id: result.sessionId,
    totalScore: result.totalScore,
    dimensions,
    summaryInterpretation: result.summaryInterpretation,
  };

  return NextResponse.json(report);
}
