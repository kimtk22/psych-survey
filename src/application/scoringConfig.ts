/**
 * 애플리케이션: 점수 계산용 설정 (JSON/설정)
 * 엑셀 스펙 반영 시 이 설정만 교체하거나 파일에서 로드
 */

/** 문항별 가중치 및 소속 차원 (mockQuestions q1~q5 기준) */
export interface QuestionWeight {
  questionId: string;
  /** 차원명 (기분, 스트레스, 대인관계 등) */
  dimension: string;
  /** 응답값→점수 변환: 라디오/체크는 옵션 인덱스 또는 라벨별 점수, 숫자는 그대로 또는 스케일 */
  weight: number;
  /** 라디오 시 옵션 순서별 점수 (인덱스 0,1,2,...) */
  optionScores?: number[];
  /** 라디오 옵션 라벨 순서 (문자열 응답을 인덱스로 변환) */
  optionLabels?: string[];
  /** 숫자 문항일 때 최소/최대 (0~100 스케일 변환용) */
  numberMin?: number;
  numberMax?: number;
}

/** 차원별 해석 템플릿: 점수 구간 → 해석 문구 */
export interface DimensionInterpretationRule {
  dimension: string;
  /** [최소점수, 최대점수] → 해석 */
  ranges: { min: number; max: number; text: string }[];
}

/** 프로토타입용 고정 설정 (mockQuestions 5문항 기준) */
export const defaultScoringConfig: {
  questionWeights: QuestionWeight[];
  dimensionRules: DimensionInterpretationRule[];
  summaryTemplates: { min: number; max: number; text: string }[];
} = {
  questionWeights: [
    {
      questionId: "q1",
      dimension: "기분",
      weight: 25,
      optionScores: [100, 66, 33, 0],
      optionLabels: ["거의 없음", "며칠", "일주일 중 절반", "거의 매일"],
    },
    {
      questionId: "q2",
      dimension: "기분",
      weight: 25,
      optionScores: [25, 25, 25, 25],
      optionLabels: ["집중이 잘 된다", "잠을 충분히 잔다", "식욕이 있다", "피로감이 없다"],
    },
    { questionId: "q3", dimension: "스트레스", weight: 10, numberMin: 1, numberMax: 10 },
    {
      questionId: "q4",
      dimension: "대인관계",
      weight: 20,
      optionScores: [100, 75, 50, 25, 0],
      optionLabels: ["매우 만족", "만족", "보통", "불만족", "매우 불만족"],
    },
    { questionId: "q5", dimension: "스트레스", weight: 4, numberMin: 0, numberMax: 30 },
  ],
  dimensionRules: [
    {
      dimension: "기분",
      ranges: [
        { min: 0, max: 40, text: "기분 조절에 어려움이 있을 수 있습니다. 규칙적인 생활과 가벼운 활동을 권합니다." },
        { min: 41, max: 70, text: "기분 안정성이 비교적 좋은 편입니다. 가벼운 일상 활동과 규칙적인 생활이 도움이 됩니다." },
        { min: 71, max: 100, text: "기분이 안정적이고 긍정적인 편입니다. 현재 패턴을 유지해 보세요." },
      ],
    },
    {
      dimension: "스트레스",
      ranges: [
        { min: 0, max: 40, text: "스트레스 수준이 높을 수 있습니다. 휴식과 취미 활동을 늘려 보세요." },
        { min: 41, max: 70, text: "스트레스 수준이 보통입니다. 휴식 시간을 갖고 취미 활동을 유지해 보세요." },
        { min: 71, max: 100, text: "스트레스 관리가 잘 되고 있습니다. 현재 방식을 유지하세요." },
      ],
    },
    {
      dimension: "대인관계",
      ranges: [
        { min: 0, max: 40, text: "대인관계에서 어려움이 있을 수 있습니다. 소통 기회를 조금씩 늘려 보세요." },
        { min: 41, max: 70, text: "대인관계가 보통 수준입니다. 관심 있는 분야로 대화를 확장해 보세요." },
        { min: 71, max: 100, text: "대인관계 만족도가 높습니다. 현재 관계를 유지하며 소통을 이어가시면 좋겠습니다." },
      ],
    },
  ],
  summaryTemplates: [
    { min: 0, max: 50, text: "전반적으로 심리적 안녕에 도움이 될 만한 여유와 관리를 권합니다. 작은 습관부터 시작해 보세요." },
    { min: 51, max: 70, text: "전반적으로 심리적 안녕 수준이 보통입니다. 스트레스 관리와 수면·기분 조절을 꾸준히 유지하시면 좋겠습니다." },
    { min: 71, max: 100, text: "전반적으로 심리적 안녕 수준이 양호한 편입니다. 스트레스 관리와 대인관계에서 강점이 있으며, 수면과 기분 조절을 꾸준히 유지하시면 좋겠습니다." },
  ],
};
