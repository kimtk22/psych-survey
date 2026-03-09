# /develop 커맨드

사용자의 요청을 받아 **기획 → 구현**까지 전체 개발 프로세스를 자동으로 수행합니다.
모든 subagent와 skill을 활용하여 체계적으로 작업합니다.

## 사용자 요청

{{input}}

## 실행 워크플로우

아래 단계를 **순서대로** 진행하세요. 각 단계에서 해당 subagent를 반드시 활용합니다.

---

### Phase 1: 요구사항 분석 및 기획 (requirements-planner)

`requirements-planner` subagent를 사용하여 다음을 수행합니다:

1. 사용자의 요청을 분석하여 핵심 목표를 파악
2. 기능적/비기능적 요구사항을 구체적으로 정의 (P0/P1/P2 우선순위 부여)
3. 기술 스택 및 아키텍처 제안
4. 마일스톤 기반 단계별 실행 계획 수립
5. 리스크 식별 및 완화 전략 제시

**출력**: 프로젝트 기획서 형태의 구조화된 계획

---

### Phase 2: UI 설계 및 구현 (ui-specialist)

Phase 1의 기획서를 기반으로, `ui-specialist` subagent를 사용하여 다음을 수행합니다:

1. Tailwind CSS 기반의 스타일링 전략 수립
2. shadcn/ui 또는 MUI에서 적합한 컴포넌트 선택
3. Atomic Design 패턴에 따른 컴포넌트 구조 설계 (Atoms → Molecules → Organisms → Pages)
4. 반응형 레이아웃 구현 (Mobile First)
5. 다크 모드, 접근성(a11y), 인터랙션 피드백(로딩/에러/빈 상태) 적용

**출력**: 컴포넌트 트리 + Tailwind 기반 UI 코드 + 반응형 대응 설명

---

### Phase 3: 비즈니스 로직 구현 (senior-code-implementer)

Phase 1의 기획서와 Phase 2의 UI를 기반으로, `senior-code-implementer` subagent를 사용하여 다음을 수행합니다:

1. 클린 아키텍처 원칙에 따라 레이어 구조 설계 (Domain → Application → Infrastructure → Presentation)
2. SOLID 원칙을 준수하는 코드 작성
3. 인터페이스 먼저 설계 후 구현체 작성
4. 의존성 주입 패턴 적용
5. 확장 가능한 디자인 패턴 적용 (Repository, Factory, Strategy 등)
6. Phase 2에서 만든 UI 컴포넌트와 비즈니스 로직 연결

**출력**: 완전하고 실행 가능한 코드 + 아키텍처 결정 요약

---

### Phase 4: 검증 및 마무리

1. 구현된 코드의 린트 에러 확인 및 수정
2. 프로젝트 구조가 기획서와 일치하는지 검증
3. 다음 단계 권장 사항 제시

---

## 참고 스킬 (반드시 준수)

아래 skill을 코드 작성 전반에 걸쳐 반드시 적용합니다:

- **nextjs-tech-stack**: pnpm + Next.js 16 (App Router) + React 18 + TypeScript 기술 스택 규칙 준수
- **code.rules**: 비전공자도 이해할 수 있게 코드마다 한국어 주석을 쉽게 달아줄 것

---

## 주의사항

- 각 Phase를 건너뛰지 말 것. 간단한 요청이라도 기획 → UI → 로직 순서를 지킬 것
- subagent 호출 시 이전 Phase의 결과물을 컨텍스트로 전달할 것
- 모호한 부분이 있으면 가정하지 말고 사용자에게 질문할 것
- 코드에는 한국어 주석을 반드시 포함할 것 (code.rules 스킬 준수)
- 모든 응답은 한국어로 작성할 것
