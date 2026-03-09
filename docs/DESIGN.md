# 심리검사 프로토타입 — 백엔드·DB·API 설계

## 1. DB 스키마 (Prisma + SQLite)

| 테이블 | 설명 |
|--------|------|
| **Response** | 문항별 응답. `sessionId`, `questionId`, `value`(JSON/텍스트), `createdAt` |
| **SurveyResult** | 세션별 결과. `sessionId`(unique), `totalScore`, `dimensions`(JSON), `summaryInterpretation`, `rawScores`(JSON), `createdAt` |
| **AccessLog** | 접속/제출 로그. `ipOrId`, `path`, `completed`, `hasError`, `errorMessage`, `createdAt` |

- 프로토타입은 SQLite. PostgreSQL 전환 시 `prisma/schema.prisma`의 `provider`와 `url`만 변경하면 됨.
- 마이그레이션: `pnpm db:migrate` (개발), `pnpm db:push` (프로토타입 빠른 적용).

## 2. API 목록

| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| POST | `/api/survey/submit` | body: `{ sessionId, answers }` → 응답 저장, 점수 계산, 결과 저장. 반환: `{ resultId }` | 없음 |
| GET | `/api/report/[id]` | resultId(sessionId)로 결과 JSON (ResultReport) | 없음 |
| GET | `/api/pdf/[id]` | resultId로 PDF 스트림, `Content-Disposition: attachment` | 없음 |
| GET | `/api/log/access?path=...` | 방문 로그 기록 (선택, 검사/결과 페이지에서 호출) | 없음 |
| POST | `/api/admin/login` | body: `{ password }` → ADMIN_SECRET 일치 시 쿠키 발급 | 없음 |
| GET | `/api/admin/logs` | 쿼리: `from`, `to`, `limit`, `offset`. AccessLog 조회 | 쿠키 또는 X-Admin-Key |

## 3. 점수 계산 (엑셀 로직 이식)

- **도메인**: `src/domain/scoring.ts` — `IScoringService`, `ScoringInput`, `ScoringResult` 인터페이스.
- **애플리케이션**: `src/application/scoringService.ts` — 설정(JSON) 기반 샘플 구현. 문항별 가중치·옵션 점수·차원별 해석 규칙은 `scoringConfig.ts`에서 관리.
- 실제 엑셀 스펙이 오면 `IScoringService` 구현체만 교체하면 됨.

## 4. 관리자 인증

- `ADMIN_SECRET` 환경변수로 비밀번호 설정.
- 로그 조회: `/api/admin/login`으로 로그인(쿠키) 또는 요청 헤더 `X-Admin-Key`에 동일 값 전달.

## 5. 접속 로그

- **제출 시**: `POST /api/survey/submit` 성공/실패 시 AccessLog에 자동 기록.
- **방문 시**(선택): `/survey`, `/result/[id]` 로드 시 클라이언트에서 `GET /api/log/access?path=...` 호출해 기록.
