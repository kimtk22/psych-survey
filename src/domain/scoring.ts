/**
 * 도메인: 점수 계산 인터페이스 및 타입
 * 실제 엑셀 스펙이 오면 이 계약만 유지하고 구현체만 교체 가능
 */

import type { AnswerValue } from "@/types/survey";

/** 차원별 점수 및 해석 (계산 결과) */
export interface DimensionScore {
  name: string;
  score: number;
  interpretation: string;
}

/** 점수 계산 서비스 입력: 문항 ID별 응답 값 */
export type ScoringInput = Record<string, AnswerValue>;

/** 점수 계산 서비스 출력 */
export interface ScoringResult {
  totalScore: number;
  dimensions: DimensionScore[];
  summaryInterpretation: string;
  /** 원점수 등 (저장용 JSON) */
  rawScores?: Record<string, unknown>;
  /** t-test 결과 (선택, 규준 비교 시) */
  tTestResult?: { t: number; pValue: number; df: number };
}

/**
 * 점수 계산 서비스 계약
 * 엑셀 기반 규준/가중치가 오면 다른 구현체로 교체
 */
export interface IScoringService {
  /**
   * 문항별 응답을 받아 총점·차원별 점수·해석을 반환
   */
  calculate(answers: ScoringInput): ScoringResult;
}
