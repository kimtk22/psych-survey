"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

/** 글로벌 에러 바운더리 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[40vh] items-center justify-center p-4">
      <Card className="max-w-md w-full border-destructive/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" aria-hidden />
            오류가 발생했습니다
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            일시적인 문제가 발생했습니다. 다시 시도해 주세요.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={reset} variant="outline" className="focus:ring-2 focus:ring-ring">
            다시 시도
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
