"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { AdminLogEntry } from "@/types/survey";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 관리자 로그 테이블 (Organism)
 * - 일시, IP/식별자, 완료·오류 여부 컬럼
 * - 기간 필터 검색·페이징 UI (API 연동은 Phase 3)
 */
interface AdminLogTableProps {
  entries: AdminLogEntry[];
  isLoading?: boolean;
  error?: string | null;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  /** 기간 필터 검색 시 호출 (start, end: YYYY-MM-DD) */
  onSearch?: (params: { start?: string; end?: string }) => void;
  /** 검색 필터 제어 (외부에서 전달해 폼과 동기화) */
  filterStart?: string;
  filterEnd?: string;
  className?: string;
}

/** 관리자 로그 테이블: 필터·정렬·페이징 UI (Organism) */
export function AdminLogTable({
  entries,
  isLoading = false,
  error = null,
  page = 1,
  totalPages = 1,
  onPageChange,
  onSearch,
  filterStart = "",
  filterEnd = "",
  className,
}: AdminLogTableProps) {
  const hasPrev = page > 1;
  const hasNext = page < totalPages;
  const [start, setStart] = React.useState(filterStart);
  const [end, setEnd] = React.useState(filterEnd);

  React.useEffect(() => {
    setStart(filterStart);
    setEnd(filterEnd);
  }, [filterStart, filterEnd]);

  const handleSearch = () => {
    onSearch?.({ start: start || undefined, end: end || undefined });
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* 기간 필터 */}
      {onSearch && (
        <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center gap-2">
            <label htmlFor="filter-start" className="text-sm text-muted-foreground">
              시작일
            </label>
            <Input
              id="filter-start"
              type="date"
              className="w-40"
              aria-label="시작일"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="filter-end" className="text-sm text-muted-foreground">
              종료일
            </label>
            <Input
              id="filter-end"
              type="date"
              className="w-40"
              aria-label="종료일"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={handleSearch} className="focus:ring-2 focus:ring-ring">
            <Search className="mr-2 h-4 w-4" aria-hidden />
            검색
          </Button>
        </div>
      )}


      {/* 테이블 */}
      <div className="rounded-md border">
        {error && (
          <div className="rounded-t-md border-b bg-destructive/10 p-4 text-sm text-destructive" role="alert">
            {error}
          </div>
        )}
        {isLoading ? (
          <div className="flex items-center justify-center py-12 text-muted-foreground" role="status" aria-live="polite">
            <span className="animate-pulse">로그를 불러오는 중…</span>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>일시</TableHead>
                <TableHead>IP/식별자</TableHead>
                <TableHead>경로</TableHead>
                <TableHead>검사 완료</TableHead>
                <TableHead>오류</TableHead>
                <TableHead className="text-right">비고</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    조건에 맞는 로그가 없습니다.
                  </TableCell>
                </TableRow>
              ) : (
                entries.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-mono text-sm">{row.timestamp}</TableCell>
                    <TableCell>{row.ipOrId}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{row.path ?? "—"}</TableCell>
                    <TableCell>
                      <Badge variant={row.completed ? "success" : "secondary"}>
                        {row.completed ? "완료" : "미완료"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={row.hasError ? "destructive" : "outline"}>
                        {row.hasError ? "오류" : "정상"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-sm">
                      {row.errorMessage ?? "—"}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        )}
      </div>

      {/* 페이징 */}
      {totalPages > 1 && onPageChange && (
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {page} / {totalPages} 페이지
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page - 1)}
              disabled={!hasPrev}
              aria-label="이전 페이지"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(page + 1)}
              disabled={!hasNext}
              aria-label="다음 페이지"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
