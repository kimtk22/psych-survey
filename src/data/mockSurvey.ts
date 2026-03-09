import type { SurveyQuestion, ResultReport, AdminLogEntry } from "@/types/survey";

/** 목업: 검사 문항 (라디오/체크/숫자 예시) */
export const mockQuestions: SurveyQuestion[] = [
  {
    id: "q1",
    text: "최근 일주일 동안 기분이 좋지 않았던 날이 얼마나 있었나요?",
    type: "radio",
    options: ["거의 없음", "며칠", "일주일 중 절반", "거의 매일"],
  },
  {
    id: "q2",
    text: "다음 중 해당하는 것을 모두 고르세요.",
    type: "checkbox",
    options: ["집중이 잘 된다", "잠을 충분히 잔다", "식욕이 있다", "피로감이 없다"],
  },
  {
    id: "q3",
    text: "스트레스를 1~10점으로 평가한다면? (1=매우 낮음, 10=매우 높음)",
    type: "number",
    min: 1,
    max: 10,
  },
  {
    id: "q4",
    text: "주변 사람들과의 관계에 만족하시나요?",
    type: "radio",
    options: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
  },
  {
    id: "q5",
    text: "지난 한 달간 숙면을 취한 날은 며칠 정도였나요? (0~30 입력)",
    type: "number",
    min: 0,
    max: 30,
  },
];

/** 목업: 결과 리포트 */
export function getMockReport(id: string): ResultReport {
  return {
    id,
    totalScore: 72,
    summaryInterpretation:
      "전반적으로 심리적 안녕 수준이 양호한 편입니다. 스트레스 관리와 대인관계에서 강점이 있으며, 수면과 기분 조절을 꾸준히 유지하시면 좋겠습니다.",
    dimensions: [
      {
        name: "기분",
        score: 75,
        interpretation: "기분 안정성이 비교적 좋은 편입니다. 가벼운 일상 활동과 규칙적인 생활이 도움이 됩니다.",
      },
      {
        name: "스트레스",
        score: 68,
        interpretation: "스트레스 수준이 보통입니다. 휴식 시간을 갖고 취미 활동을 유지해 보세요.",
      },
      {
        name: "대인관계",
        score: 80,
        interpretation: "대인관계 만족도가 높습니다. 현재 관계를 유지하며 소통을 이어가시면 좋겠습니다.",
      },
    ],
  };
}

/** 목업: 관리자 로그 목록 */
export const mockLogEntries: AdminLogEntry[] = [
  {
    id: "1",
    timestamp: "2025-03-09 14:32:01",
    ipOrId: "192.168.0.1",
    path: "/api/survey/submit",
    completed: true,
    hasError: false,
  },
  {
    id: "2",
    timestamp: "2025-03-09 13:15:22",
    ipOrId: "session-abc123",
    path: "/api/survey/submit",
    completed: false,
    hasError: true,
    errorMessage: "타임아웃",
  },
  {
    id: "3",
    timestamp: "2025-03-08 11:00:00",
    ipOrId: "10.0.0.5",
    path: "/api/survey/submit",
    completed: true,
    hasError: false,
  },
];
