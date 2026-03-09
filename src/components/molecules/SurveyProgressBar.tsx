import { Progress } from "@/components/ui/progress";
import { ProgressText } from "@/components/atoms/ProgressText";
import { cn } from "@/lib/utils";

/** 진행률 바 + 텍스트 (예: 5/20) - Molecule */
interface SurveyProgressBarProps {
  current: number;
  total: number;
  className?: string;
}

export function SurveyProgressBar({ current, total, className }: SurveyProgressBarProps) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className={cn("space-y-2", className)} role="progressbar" aria-valuenow={current} aria-valuemin={0} aria-valuemax={total} aria-label="검사 진행률">
      <div className="flex justify-between items-center">
        <ProgressText current={current} total={total} />
      </div>
      <Progress value={percent} className="h-2" />
    </div>
  );
}
