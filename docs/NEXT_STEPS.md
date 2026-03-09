# 다음 단계 가이드 (Next Steps)

프로토타입 이후 진행할 작업을 기억하기 쉽게 정리한 문서입니다.

---

## 1. 엑셀 스펙 반영 (실제 검사 로직 적용)

클라이언트에서 **문항 목록·계산 수식·규준표**를 받으면 아래만 수정하면 됩니다.

| 할 일 | 위치 | 설명 |
|--------|------|------|
| 문항 목록 반영 | `src/data/mockSurvey.ts` 또는 DB/API | 실제 문항으로 교체 |
| 계산 공식 이식 | `src/application/scoringService.ts` | 엑셀 수식 → TypeScript 함수 |
| 가중치·규준표 | `src/application/scoringConfig.ts` | 문항별 점수·차원 해석 규칙 |
| t-test 등 통계 | 동일 서비스 또는 별도 모듈 | 엑셀에 정의된 통계 로직 추가 |

**인터페이스**: `src/domain/scoring.ts`의 `IScoringService` 유지 → **구현체만 교체**하면 됨.

---

## 2. 한글 PDF 출력

| 할 일 | 방법 |
|--------|------|
| 한글 폰트 추가 | `public/fonts/NotoSansKR-Regular.ttf` 파일 넣기 |
| PDF 컴포넌트에 폰트 등록 | `src/app/api/pdf/[id]/route.ts` 등에서 해당 폰트 경로 사용 |

폰트 없으면 기본 Helvetica로 출력됩니다.

---

## 3. 배포 (2026년 6월 목표)

| 단계 | 내용 |
|--------|------|
| 호스팅 | Vercel 등으로 Next.js 배포 |
| DB | SQLite → PostgreSQL 권장 (Neon, Supabase 등) |
| 환경 변수 | `DATABASE_URL`, `ADMIN_SECRET` 등 스테이징/운영 설정 |
| 도메인 | 클라이언트 제공 도메인 연결 (DNS 설정) |

`prisma/schema.prisma`에서 `provider = "postgresql"`, `url`만 바꾸면 DB 전환 가능.

---

## 4. 관리자 페이지 보안 강화 (선택)

| 할 일 | 설명 |
|--------|------|
| `/admin` 라우트 보호 | 미들웨어에서 쿠키 검사 → 비인증 시 로그인 페이지로 리다이렉트 |
| 세션 만료 | 로그인 쿠키 유효 시간 설정 |

현재는 `/admin/logs` 페이지에서 로그인 폼으로 인증 후 조회 가능.

---

## 5. 체크리스트 (한눈에 보기)

- [ ] **엑셀 스펙** — 문항·계산 공식·규준표 받고 `scoringService` / `scoringConfig` 반영
- [ ] **한글 PDF** — `public/fonts/NotoSansKR-Regular.ttf` 추가 후 PDF 라우트에 적용
- [ ] **배포** — Vercel + PostgreSQL(Neon 등) + 도메인 연결
- [ ] **관리자 보안** — `/admin` 미들웨어 가드 및 세션 만료 설정

---

## 참고 문서

- **설계 전반**: [DESIGN.md](./DESIGN.md)
- **실행 방법**: [../README.md](../README.md)
