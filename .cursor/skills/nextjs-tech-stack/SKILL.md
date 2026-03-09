---
name: nextjs-tech-stack
description: 프로젝트 기술 스택 규칙을 정의합니다. pnpm 패키지 매니저, Next.js 16 (App Router), React 18, TypeScript 환경에서 코드를 작성할 때 적용합니다. 새 프로젝트 생성, 의존성 설치, 컴포넌트 작성, 라우팅, 데이터 페칭 등 모든 프론트엔드 작업 시 사용합니다.
---

# Next.js 기술 스택 규칙

## 필수 기술 스택

| 항목 | 기술 | 버전 |
|------|------|------|
| 패키지 매니저 | pnpm | latest |
| 프레임워크 | Next.js | 16 |
| UI 라이브러리 | React | 18 |
| 언어 | TypeScript | strict mode |
| 스타일링 | Tailwind CSS | latest |
| 컴포넌트 | shadcn/ui | latest |

## pnpm 규칙

- npm, yarn은 사용 금지. **항상 pnpm 사용**
- 프로젝트 생성: `pnpm create next-app@latest`
- 의존성 설치: `pnpm add <package>` / `pnpm add -D <package>`
- 스크립트 실행: `pnpm dev`, `pnpm build`, `pnpm start`
- 패키지 실행: `pnpm dlx <command>` (npx 대신)
- shadcn/ui 추가: `pnpm dlx shadcn@latest add <component>`

## Next.js 16 App Router 규칙

### 파일 컨벤션
```
app/
├── layout.tsx          # 루트 레이아웃 (필수)
├── page.tsx            # 홈 페이지
├── loading.tsx         # Suspense 폴백
├── error.tsx           # 에러 바운더리 ('use client' 필수)
├── not-found.tsx       # 404 페이지
├── globals.css         # 전역 스타일
├── api/
│   └── [resource]/
│       └── route.ts    # API Route Handler
└── [feature]/
    ├── layout.tsx
    ├── page.tsx
    └── _components/    # 페이지 전용 컴포넌트
```

### Server vs Client Component
- **기본값은 Server Component** — `'use client'` 없이 작성
- 다음 경우에만 `'use client'` 선언:
  - `useState`, `useEffect`, `useRef` 등 React 훅 사용
  - `onClick`, `onChange` 등 이벤트 핸들러 사용
  - 브라우저 전용 API 사용 (`window`, `document` 등)
- Client Component는 컴포넌트 트리의 **가장 하위(leaf)**에 배치

### 데이터 페칭
```tsx
// Server Component에서 직접 데이터 페칭 (권장)
export default async function Page() {
  const data = await fetchData()
  return <DataList items={data} />
}
```

### Server Actions
```tsx
// 폼 제출, 데이터 뮤테이션에 사용
'use server'

export async function createItem(formData: FormData) {
  const title = formData.get('title') as string
  // DB 저장 로직
  revalidatePath('/items')
}
```

### 라우팅
- 동적 라우트: `app/posts/[id]/page.tsx`
- 라우트 그룹: `app/(auth)/login/page.tsx` (URL에 영향 없음)
- 병렬 라우트: `@modal`, `@sidebar` 등
- 인터셉팅 라우트: `(.)photo/[id]`

## React 18 규칙

- `useTransition`: 비긴급 상태 업데이트에 사용
- `useDeferredValue`: 비긴급 값 디퍼링에 사용
- `Suspense`: 비동기 컴포넌트 경계에 적극 활용
- `React.memo`, `useMemo`, `useCallback`: 성능 최적화 필요 시 사용
- React 19 전용 API (use, useFormStatus 등) **사용 금지**

## 프로젝트 초기 설정 체크리스트

새 프로젝트 생성 시:
1. `pnpm create next-app@latest --typescript --tailwind --eslint --app --src-dir`
2. `pnpm dlx shadcn@latest init`
3. 필요한 shadcn/ui 컴포넌트 추가
4. `tsconfig.json`에서 `"strict": true` 확인
5. path alias `@/` 설정 확인
