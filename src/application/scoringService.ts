/**
 * 애플리케이션: 점수 계산 서비스 (샘플 구현)
 * 입력: 문항 ID별 응답 → 출력: totalScore, dimensions, summaryInterpretation
 * 엑셀 스펙이 오면 이 모듈만 교체 가능 (IScoringService 계약 유지)
 */

import type { AnswerValue } from "@/types/survey";
import type { IScoringService, ScoringInput, ScoringResult, DimensionScore } from "@/domain/scoring";
import { defaultScoringConfig } from "./scoringConfig";
import type { QuestionWeight } from "./scoringConfig";

/** 응답값을 0~100 점수로 변환 (라디오: optionLabels 인덱스→optionScores, 숫자: min~max → 0~100) */
function answerToScore(value: AnswerValue, q: QuestionWeight): number {
  const { optionScores, optionLabels, numberMin = 0, numberMax = 100 } = q;

  if (typeof value === "number") {
    const min = numberMin;
    const max = numberMax;
    const range = max - min || 1;
    return Math.max(0, Math.min(100, ((value - min) / range) * 100));
  }
  if (Array.isArray(value)) {
    const n = optionLabels?.length ?? 4;
    if (optionScores && optionScores.length > 0) {
      let sum = 0;
      for (const v of value) {
        const idx = optionLabels?.indexOf(String(v)) ?? -1;
        sum += idx >= 0 ? (optionScores[idx] ?? 0) : 0;
      }
      return Math.min(100, sum);
    }
    return (value.length / n) * 100;
  }
  const idx = optionLabels ? optionLabels.indexOf(String(value)) : -1;
  if (optionScores && optionScores.length > 0 && idx >= 0) return optionScores[idx] ?? 50;
  return 50;
}

/** 구간 규칙에서 해석 텍스트 찾기 */
function getInterpretation(
  score: number,
  ranges: { min: number; max: number; text: string }[]
): string {
  const r = ranges.find((x) => score >= x.min && score <= x.max);
  return r?.text ?? "해당 구간 해석이 없습니다.";
}

/**
 * 샘플 점수 계산 서비스 (설정 기반)
 */
export class SampleScoringService implements IScoringService {
  calculate(answers: ScoringInput): ScoringResult {
    const { questionWeights, dimensionRules, summaryTemplates } = defaultScoringConfig;
    const dimensionSums: Record<string, number> = {};
    const dimensionCounts: Record<string, number> = {};

    for (const q of questionWeights) {
      const val = answers[q.questionId];
      if (val === undefined || val === null) continue;
      const score = answerToScore(val, q);
      dimensionSums[q.dimension] = (dimensionSums[q.dimension] ?? 0) + score;
      dimensionCounts[q.dimension] = (dimensionCounts[q.dimension] ?? 0) + 1;
    }

    const dimensions: DimensionScore[] = [];
    const uniqueDimensions = [...new Set(questionWeights.map((x) => x.dimension))];
    for (const dimName of uniqueDimensions) {
      const sum = dimensionSums[dimName] ?? 0;
      const count = dimensionCounts[dimName] ?? 1;
      const avg = count > 0 ? Math.round((sum / count) * 100) / 100 : 0;
      const rules = dimensionRules.find((r) => r.dimension === dimName);
      dimensions.push({
        name: dimName,
        score: Math.round(avg * 10) / 10,
        interpretation: rules ? getInterpretation(avg, rules.ranges) : "",
      });
    }

    const totalScore =
      dimensions.length > 0
        ? Math.round((dimensions.reduce((a, d) => a + d.score, 0) / dimensions.length) * 10) / 10
        : 0;
    const summaryText = getInterpretation(totalScore, summaryTemplates);

    return {
      totalScore,
      dimensions,
      summaryInterpretation: summaryText,
      rawScores: { dimensionSums, dimensionCounts } as Record<string, unknown>,
    };
  }
}

/** 싱글톤 인스턴스 (API에서 주입 가능하도록 함수로 노출) */
let _instance: IScoringService | null = null;

export function getScoringService(): IScoringService {
  if (!_instance) _instance = new SampleScoringService();
  return _instance;
}
