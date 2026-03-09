"use client";

import * as React from "react";
import { useParams } from "next/navigation";
import { ResultReportLayout } from "@/components/organisms/ResultReportLayout";
import type { ResultReport } from "@/types/survey";

/**
 * 결과 리포트 페이지
 * - GET /api/report/[id]로 데이터 로드, 요약·차원별 해석, PDF 다운로드
 */
export default function ResultPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const [report, setReport] = React.useState<ResultReport | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);

  React.useEffect(() => {
    if (!id) {
      setError("결과 ID가 없습니다.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    fetch(`/api/report/${encodeURIComponent(id)}`)
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? "결과를 찾을 수 없습니다." : "불러오기 실패");
        return res.json();
      })
      .then((data) => {
        setReport(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // 결과 페이지 방문 로그 (선택)
  React.useEffect(() => {
    if (!id) return;
    fetch(`/api/log/access?path=${encodeURIComponent(`/result/${id}`)}`).catch(() => {});
  }, [id]);

  const handleDownloadPdf = React.useCallback(() => {
    if (!id) return;
    setIsDownloading(true);
    fetch(`/api/pdf/${encodeURIComponent(id)}`)
      .then((res) => {
        if (!res.ok) throw new Error("PDF 생성에 실패했습니다.");
        return res.blob();
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `psych-report-${id}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      })
      .catch(() => {
        if (typeof window !== "undefined") window.alert("PDF 다운로드에 실패했습니다.");
      })
      .finally(() => {
        setIsDownloading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl py-12 text-center text-muted-foreground" role="status">
        결과를 불러오는 중…
      </div>
    );
  }
  if (error || !report) {
    return (
      <div className="mx-auto max-w-3xl rounded-lg border border-destructive/50 bg-destructive/10 p-6 text-destructive" role="alert">
        {error ?? "결과를 불러올 수 없습니다."}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold mb-6" id="result-heading">
        검사 결과
      </h1>
      <ResultReportLayout
        report={report}
        onDownloadPdf={handleDownloadPdf}
        isDownloading={isDownloading}
      />
    </div>
  );
}
