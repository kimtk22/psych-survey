import { cn } from "@/lib/utils";

/** 진행률 숫자 표시 (예: 5/20) - Atom */
interface ProgressTextProps {
  current: number;
  total: number;
  className?: string;
}

export function ProgressText({ current, total, className }: ProgressTextProps) {
  return (
    <span className={cn("text-sm font-medium text-muted-foreground", className)} aria-live="polite">
      <span className="font-semibold text-foreground">{current}</span>
      <span aria-hidden="true"> / {total}</span>
    </span>
  );
}
