import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** 결과 리포트의 요약 블록(점수 + 해석) - Molecule */
interface ReportSummaryBlockProps {
  title: string;
  score?: number;
  interpretation: string;
  className?: string;
}

export function ReportSummaryBlock({
  title,
  score,
  interpretation,
  className,
}: ReportSummaryBlockProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          {title}
          {score !== undefined && (
            <Badge variant="secondary" className="font-mono">
              {score}점
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{interpretation}</p>
      </CardContent>
    </Card>
  );
}
