/**
 * POST /api/survey/submit
 * 검사 응답 제출: Response 저장, AccessLog 기록, 점수 계산 후 SurveyResult 저장
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/infrastructure/prisma";
import { getScoringService } from "@/application/scoringService";
import type { SurveySubmitBody } from "@/types/survey";

/** 요청에서 IP 또는 식별자 추출 */
function getIpOrId(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  if (realIp) return realIp;
  return "unknown";
}

export async function POST(request: NextRequest) {
  const path = "/api/survey/submit";
  const ipOrId = getIpOrId(request);

  try {
    const body = (await request.json()) as SurveySubmitBody;
    const { sessionId, answers } = body;

    if (!sessionId || typeof answers !== "object") {
      await prisma.accessLog.create({
        data: {
          ipOrId,
          path,
          completed: false,
          hasError: true,
          errorMessage: "sessionId 또는 answers 누락",
        },
      });
      return NextResponse.json(
        { error: "sessionId와 answers가 필요합니다." },
        { status: 400 }
      );
    }

    // 1) Response 테이블에 문항별 응답 저장
    const valueStr = JSON.stringify(answers);
    await prisma.$transaction(async (tx) => {
      for (const [questionId, value] of Object.entries(answers)) {
        await tx.response.create({
          data: {
            sessionId,
            questionId,
            value: typeof value === "object" ? JSON.stringify(value) : String(value),
          },
        });
      }

      // 2) 점수 계산
      const scoring = getScoringService().calculate(answers);

      // 3) SurveyResult 저장 (sessionId 유니크: 재제출 시 업데이트)
      const resultData = {
        sessionId,
        totalScore: scoring.totalScore,
        dimensions: JSON.stringify(scoring.dimensions),
        summaryInterpretation: scoring.summaryInterpretation,
        rawScores: scoring.rawScores ? JSON.stringify(scoring.rawScores) : null,
      };
      await tx.surveyResult.upsert({
        where: { sessionId },
        create: resultData,
        update: {
          totalScore: resultData.totalScore,
          dimensions: resultData.dimensions,
          summaryInterpretation: resultData.summaryInterpretation,
          rawScores: resultData.rawScores,
        },
      });
    });

    // 4) 성공 로그
    await prisma.accessLog.create({
      data: {
        ipOrId,
        path,
        completed: true,
        hasError: false,
        errorMessage: null,
      },
    });

    return NextResponse.json({ resultId: sessionId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "제출 처리 중 오류";
    await prisma.accessLog.create({
      data: {
        ipOrId,
        path,
        completed: false,
        hasError: true,
        errorMessage: message,
      },
    }).catch(() => {});
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
