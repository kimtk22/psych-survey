"use client";

/**
 * 문항 카드 (Molecule)
 * - 문항 텍스트 + 타입별 응답 UI (라디오/체크박스/숫자 입력)
 */
import * as React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { SurveyQuestion, AnswerValue } from "@/types/survey";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: SurveyQuestion;
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
  questionNumber: number;
  className?: string;
}

/** 문항 카드: 문항 텍스트 + 응답 선택/입력 (Molecule) */
export function QuestionCard({
  question,
  value,
  onChange,
  questionNumber,
  className,
}: QuestionCardProps) {
  const id = `q-${question.id}`;

  return (
    <Card className={cn("focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2", className)}>
      <CardHeader>
        <Label htmlFor={id} className="text-base font-medium cursor-default">
          {questionNumber}. {question.text}
        </Label>
      </CardHeader>
      <CardContent className="pt-0">
        {question.type === "radio" && question.options && (
          <RadioGroup
            value={typeof value === "string" ? value : undefined}
            onValueChange={(v) => onChange(v)}
            name={id}
            id={id}
            className="flex flex-col gap-3"
            aria-label={question.text}
          >
            {question.options.map((opt, i) => (
              <label
                key={i}
                className="flex items-center gap-3 rounded-md border p-3 cursor-pointer hover:bg-muted/50 focus-within:bg-muted/50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
              >
                <RadioGroupItem value={opt} id={`${id}-${i}`} />
                <span className="text-sm">{opt}</span>
              </label>
            ))}
          </RadioGroup>
        )}

        {question.type === "checkbox" && question.options && (
          <div className="flex flex-col gap-3" role="group" aria-label={question.text}>
            {question.options.map((opt, i) => {
              const selected = Array.isArray(value) ? value.includes(opt) : false;
              return (
                <label
                  key={i}
                  className="flex items-center gap-3 rounded-md border p-3 cursor-pointer hover:bg-muted/50"
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={(e) => {
                      const next = Array.isArray(value) ? [...value] : [];
                      if (e.target.checked) next.push(opt);
                      else {
                        const idx = next.indexOf(opt);
                        if (idx !== -1) next.splice(idx, 1);
                      }
                      onChange(next);
                    }}
                    className="h-4 w-4 rounded border-primary text-primary focus:ring-2 focus:ring-ring"
                    aria-label={opt}
                  />
                  <span className="text-sm">{opt}</span>
                </label>
              );
            })}
          </div>
        )}

        {question.type === "number" && (
          <Input
            id={id}
            type="number"
            min={question.min}
            max={question.max}
            value={value === undefined ? "" : String(value)}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "") onChange(0);
              else onChange(Number(v));
            }}
            aria-label={question.text}
          />
        )}
      </CardContent>
    </Card>
  );
}
