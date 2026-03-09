"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SurveyStepFlow } from "@/components/organisms/SurveyStepFlow";
import { mockQuestions } from "@/data/mockSurvey";
import type { AnswerValue } from "@/types/survey";

/** 클라이언트에서 사용할 세션 ID 생성 (한 번 생성 후 유지) */
function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return `s-${Date.now()}`;
  const key = "psych-survey-session-id";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `s-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

/**
 * 검사 진행 페이지
 * - 진행률(예: 5/20), 한 문항씩 표시, 이전/다음/제출
 * - 제출 시 POST /api/survey/submit 호출 후 /result/[id] 이동
 */
export default function SurveyPage() {
  const router = useRouter();
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, AnswerValue>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  // 검사 시작 방문 로그 (선택)
  React.useEffect(() => {
    fetch("/api/log/access?path=/survey").catch(() => {});
  }, []);

  const handleAnswerChange = React.useCallback((questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setSubmitError(null);
  }, []);

  const handleSubmit = React.useCallback(async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    const sessionId = getOrCreateSessionId();
    try {
      const res = await fetch("/api/survey/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, answers }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.error ?? "제출에 실패했습니다.");
        setIsSubmitting(false);
        return;
      }
      const resultId = data.resultId ?? sessionId;
      router.push(`/result/${resultId}`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "네트워크 오류가 발생했습니다.");
      setIsSubmitting(false);
    }
  }, [answers, router]);

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="sr-only">검사 진행</h2>
      {submitError && (
        <div className="mb-4 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive" role="alert">
          {submitError}
        </div>
      )}
      <SurveyStepFlow
        questions={mockQuestions}
        currentStep={step}
        onStepChange={setStep}
        answers={answers}
        onAnswerChange={handleAnswerChange}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
