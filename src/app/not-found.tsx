import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** 404 페이지 */
export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-4">
      <Card className="max-w-md w-full text-center">
        <CardHeader>
          <CardTitle className="text-2xl">페이지를 찾을 수 없습니다</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-6">
            요청하신 주소가 없거나 이동되었을 수 있습니다.
          </p>
          <Button asChild variant="default" className="focus:ring-2 focus:ring-ring">
            <Link href="/">홈으로</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
