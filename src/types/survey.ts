/** 문항 응답 타입: 라디오(단일), 체크(복수), 숫자 입력 */
export type QuestionType = "radio" | "checkbox" | "number";

/** 단일 문항 정의 */
export interface SurveyQuestion {
  id: string;
  text: string;
  type: QuestionType;
  /** radio/checkbox일 때 선택지 라벨 */
  options?: string[];
  /** number일 때 최소/최대 (선택) */
  min?: number;
  max?: number;
}

/** 검사 세션(목업) */
export interface SurveySession {
  id: string;
  title: string;
  totalQuestions: number;
  questions: SurveyQuestion[];
}

/** 문항별 응답 값 */
export type AnswerValue = string | string[] | number;

/** 결과 리포트: 요약 점수 및 차원별 해석 */
export interface ResultReport {
  id: string;
  totalScore: number;
  dimensions: { name: string; score: number; interpretation: string }[];
  summaryInterpretation: string;
}

/** 관리자 로그 행 (UI용) */
export interface AdminLogEntry {
  id: string;
  timestamp: string;
  ipOrId: string;
  path: string;
  completed: boolean;
  hasError: boolean;
  errorMessage?: string;
}

// --- API 요청/응답 타입 ---

/** 검사 제출 API 요청 body */
export interface SurveySubmitBody {
  sessionId: string;
  answers: Record<string, AnswerValue>;
}

/** 검사 제출 API 응답 */
export interface SurveySubmitResponse {
  resultId: string;
}

/** t-test 결과 (선택, 엑셀 로직 이식 시 확장) */
export interface TTestResult {
  t: number;
  pValue: number;
  df: number;
}
