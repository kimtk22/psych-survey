import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipboardList } from "lucide-react";

/**
 * 검사 시작 페이지
 * - 타이틀, 안내 문구, "검사 시작" 버튼 → /survey 로 이동
 */
export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <section className="text-center space-y-4" aria-labelledby="survey-title">
        <h1 id="survey-title" className="text-3xl font-bold tracking-tight">
          웹 기반 심리검사
        </h1>
        <p className="text-muted-foreground text-lg">
          회원가입 없이 참여할 수 있는 간단한 심리검사입니다.
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" aria-hidden />
            안내 사항
          </CardTitle>
          <CardDescription>
            본 검사는 프로토타입이며, PC 웹 환경에 최적화되어 있습니다.
            문항에 성실히 응답하시면 결과 리포트를 확인하실 수 있습니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>소요 시간: 약 5분</li>
            <li>문항 수: 5문항 (예시)</li>
            <li>결과는 즉시 확인 가능하며 PDF로 저장할 수 있습니다.</li>
          </ul>
          <div className="pt-4">
            <Button asChild size="lg" className="w-full sm:w-auto focus:ring-2 focus:ring-ring">
              <Link href="/survey">검사 시작</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
