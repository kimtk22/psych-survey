"use client";

import * as React from "react";
import { AdminLogTable } from "@/components/organisms/AdminLogTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminLogEntry } from "@/types/survey";

const PAGE_SIZE = 20;

/**
 * 관리자 로그 페이지
 * - 인증: 비밀번호 입력 후 로그인(쿠키) 또는 API 키 헤더로 GET /api/admin/logs 호출
 */
export default function AdminLogsPage() {
  const [authenticated, setAuthenticated] = React.useState(false);
  const [password, setPassword] = React.useState("");
  const [loginError, setLoginError] = React.useState<string | null>(null);
  const [apiKey, setApiKey] = React.useState("");
  const [entries, setEntries] = React.useState<AdminLogEntry[]>([]);
  const [total, setTotal] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [filterStart, setFilterStart] = React.useState("");
  const [filterEnd, setFilterEnd] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const fetchLogs = React.useCallback(
    (opts?: { from?: string; to?: string; limit?: number; offset?: number }) => {
      if (!authenticated && !apiKey) return;
      setIsLoading(true);
      setError(null);
      const params = new URLSearchParams();
      if (opts?.from) params.set("from", opts.from);
      if (opts?.to) params.set("to", opts.to);
      params.set("limit", String(opts?.limit ?? PAGE_SIZE));
      params.set("offset", String(opts?.offset ?? 0));
      const headers: HeadersInit = {};
      if (apiKey) headers["X-Admin-Key"] = apiKey;
      fetch(`/api/admin/logs?${params}`, { credentials: "include", headers })
        .then((res) => {
          if (res.status === 401) {
            setAuthenticated(false);
            setError("인증이 필요합니다.");
            return null;
          }
          if (!res.ok) throw new Error("로그를 불러오지 못했습니다.");
          return res.json();
        })
        .then((data) => {
          if (data) {
            setEntries(data.entries ?? []);
            setTotal(data.total ?? 0);
          }
        })
        .catch((err) => setError(err instanceof Error ? err.message : "오류"))
        .finally(() => setIsLoading(false));
    },
    [authenticated, apiKey]
  );

  React.useEffect(() => {
    if (authenticated || apiKey) {
      const offset = (page - 1) * PAGE_SIZE;
      fetchLogs({
        from: filterStart || undefined,
        to: filterEnd || undefined,
        limit: PAGE_SIZE,
        offset,
      });
    }
  }, [authenticated, apiKey, page, filterStart, filterEnd, fetchLogs]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
      credentials: "include",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setLoginError(data.error ?? "로그인에 실패했습니다.");
      return;
    }
    setAuthenticated(true);
    setPage(1);
  };

  const handleSearch = (params: { start?: string; end?: string }) => {
    setFilterStart(params.start ?? "");
    setFilterEnd(params.end ?? "");
    setPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // 로그인 폼 또는 API 키 입력
  if (!authenticated && !apiKey) {
    return (
      <div className="space-y-6 max-w-md">
        <h1 className="text-2xl font-bold">관리자 로그</h1>
        <p className="text-muted-foreground text-sm">
          비밀번호를 입력하거나 API 키를 입력한 뒤 조회하세요. API 키는 요청 헤더 X-Admin-Key로 전달됩니다.
        </p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-password">비밀번호</Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="ADMIN_SECRET"
              className="max-w-xs"
            />
          </div>
          {loginError && (
            <p className="text-sm text-destructive" role="alert">
              {loginError}
            </p>
          )}
          <Button type="submit">로그인</Button>
        </form>
        <div className="space-y-2">
          <Label htmlFor="admin-api-key">또는 API 키 (헤더로 전달)</Label>
          <Input
            id="admin-api-key"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="X-Admin-Key"
            className="max-w-xs"
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              if (apiKey) {
                setAuthenticated(true);
                setPage(1);
              }
            }}
          >
            API 키로 조회
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">관리자 로그</h1>
        <p className="text-muted-foreground text-sm mt-1">
          검사 참여 로그를 조회합니다. 기간 필터와 페이징이 적용됩니다.
        </p>
      </div>
      <AdminLogTable
        entries={entries}
        isLoading={isLoading}
        error={error}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        onSearch={handleSearch}
        filterStart={filterStart}
        filterEnd={filterEnd}
      />
    </div>
  );
}
