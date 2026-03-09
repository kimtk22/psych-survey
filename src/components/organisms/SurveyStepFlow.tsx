"use client";

/**
 * 검사 스텝 플로우 (Organism)
 * - 진행률 바 + 현재 문항 카드 + 이전/다음/제출 버튼
 */
import * as React from "react";
import { Button } from "@/components/ui/button";
import { QuestionCard } from "@/components/molecules/QuestionCard";
import { SurveyProgressBar } from "@/components/molecules/SurveyProgressBar";
import type { SurveyQuestion, AnswerValue } from "@/types/survey";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

interface SurveyStepFlowProps {
  questions: SurveyQuestion[];
  /** 현재 스텝(0-based) */
  currentStep: number;
  onStepChange: (step: number) => void;
  answers: Record<string, AnswerValue>;
  onAnswerChange: (questionId: string, value: AnswerValue) => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

/** 문항 리스트/스텝 플로우: 진행률 + 한 문항씩 표시 + 이전/다음/제출 (Organism) */
export function SurveyStepFlow({
  questions,
  currentStep,
  onStepChange,
  answers,
  onAnswerChange,
  onSubmit,
  isSubmitting = false,
}: SurveyStepFlowProps) {
  const question = questions[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === questions.length - 1;

  if (!question) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
        문항을 불러올 수 없습니다.
      </div>
    );
  }

  const handleNext = () => {
    if (isLast) onSubmit();
    else onStepChange(currentStep + 1);
  };

  const handlePrev = () => {
    if (!isFirst) onStepChange(currentStep - 1);
  };

  return (
    <div className="space-y-6">
      <SurveyProgressBar current={currentStep + 1} total={questions.length} />

      <QuestionCard
        question={question}
        value={answers[question.id]}
        onChange={(value) => onAnswerChange(question.id, value)}
        questionNumber={currentStep + 1}
      />

      <div className="flex justify-between gap-4 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrev}
          disabled={isFirst}
          className="focus:ring-2 focus:ring-ring"
        >
          <ChevronLeft className="mr-1 h-4 w-4" aria-hidden />
          이전
        </Button>
        <Button
          type="button"
          onClick={handleNext}
          disabled={isSubmitting}
          className="min-w-[100px] focus:ring-2 focus:ring-ring"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              제출 중…
            </>
          ) : isLast ? (
            "제출"
          ) : (
            <>
              다음
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
