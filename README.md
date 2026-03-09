# 심리검사 프로토타입 (psych-survey)

Next.js 16 App Router + React 18 + TypeScript 기반 웹 심리검사 프로토타입입니다.

## 실행 방법

```bash
cp .env.example .env   # DATABASE_URL, ADMIN_SECRET 설정
pnpm install
pnpm db:generate
pnpm db:migrate       # 최초 1회 마이그레이션 (이름 입력 시 예: init)
pnpm dev
```

- **검사 플로우**: 홈 → 검사 시작 → 응답 제출 → 결과 확인 → PDF 다운로드
- **관리자 로그**: `/admin/logs` 에서 비밀번호(또는 API 키) 입력 후 로그 조회

## 설계·다음 단계

- **설계 내역**: DB 스키마, API 목록, 점수 계산·관리자 인증·접속 로그 — [docs/DESIGN.md](docs/DESIGN.md)
- **다음 단계**: 엑셀 스펙 반영, 한글 PDF, 배포, 관리자 보안 — [docs/NEXT_STEPS.md](docs/NEXT_STEPS.md)

## 한글 PDF

한글 폰트를 쓰려면 `public/fonts/NotoSansKR-Regular.ttf` 를 추가하세요. 없으면 Helvetica로 출력됩니다.
