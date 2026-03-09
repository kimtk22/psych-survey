/** 글로벌 로딩 UI (Suspense 폴백) */
export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden />
        <span className="text-sm text-muted-foreground">불러오는 중…</span>
      </div>
    </div>
  );
}
