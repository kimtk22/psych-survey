import { Button } from "@/components/ui/button";
import { ReportSummaryBlock } from "@/components/molecules/ReportSummaryBlock";
import type { ResultReport } from "@/types/survey";
import { FileDown } from "lucide-react";

interface ResultReportLayoutProps {
  report: ResultReport;
  onDownloadPdf?: () => void;
  isDownloading?: boolean;
}

/** 결과 리포트 전체 레이아웃: 요약 + 차원별 점수/해석 + PDF 다운로드 (Organism) */
export function ResultReportLayout({
  report,
  onDownloadPdf,
  isDownloading = false,
}: ResultReportLayoutProps) {
  return (
    <div className="space-y-8">
      <section aria-labelledby="result-summary">
        <h2 id="result-summary" className="text-xl font-semibold mb-4">
          종합 해석
        </h2>
        <ReportSummaryBlock
          title="전체 요약"
          score={report.totalScore}
          interpretation={report.summaryInterpretation}
        />
      </section>

      <section aria-labelledby="result-dimensions">
        <h2 id="result-dimensions" className="text-xl font-semibold mb-4">
          차원별 결과
        </h2>
        <div className="grid gap-4 sm:grid-cols-1">
          {report.dimensions.map((dim) => (
            <ReportSummaryBlock
              key={dim.name}
              title={dim.name}
              score={dim.score}
              interpretation={dim.interpretation}
            />
          ))}
        </div>
      </section>

      {onDownloadPdf && (
        <div className="flex justify-center pt-4">
          <Button
            onClick={onDownloadPdf}
            disabled={isDownloading}
            size="lg"
            className="focus:ring-2 focus:ring-ring"
          >
            {isDownloading ? (
              "다운로드 준비 중…"
            ) : (
              <>
                <FileDown className="mr-2 h-5 w-5" aria-hidden />
                PDF 다운로드
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
