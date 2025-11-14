# 아키텍처 문서

## 시스템 개요

RAiDesk는 완전히 클라이언트 사이드에서 동작하는 SPA(Single Page Application)입니다. 백엔드 서버 없이 브라우저의 localStorage를 사용하여 상태를 유지합니다.

## 기술 스택

```
┌─────────────────────────────────────┐
│         React 18 + TypeScript       │
├─────────────────────────────────────┤
│  Vite (빌드)  │  Tailwind (스타일)  │
├─────────────────────────────────────┤
│    js-yaml    │   framer-motion    │
├─────────────────────────────────────┤
│         Browser APIs                │
│  • localStorage                     │
│  • Blob/File Download              │
└─────────────────────────────────────┘
```

## 컴포넌트 계층 구조

```
App.tsx (상태 관리 & 비즈니스 로직)
├── Header.tsx
├── Stepper.tsx
│   └── Badge.tsx
├── MainGrid
│   ├── ScenarioEditor.tsx
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   └── Badge.tsx
│   └── ExecutionPanel.tsx
│       ├── Tabs.tsx
│       ├── Card.tsx
│       └── Badge.tsx
└── JournalPanel.tsx
    ├── Card.tsx
    └── Button.tsx
```

## 상태 관리

### AppState 구조

```typescript
interface AppState {
  yamlText: string;           // YAML 에디터 내용
  answers: Record<string, string>;  // 사용자 답변
  parsed: {
    scenario?: Scenario;      // 파싱된 시나리오
  };
  stage: Stage;               // 현재 단계
  options: OptionPlan[];      // 생성된 옵션
  critiques: Critique[];      // 비판 결과
  decision?: Decision;        // 최종 결정
  journal: JournalItem[];     // 감사 로그
  error?: string;             // 오류 메시지
}
```

### 상태 흐름

```
[사용자 입력] → [검증] → [실행]
                           ↓
              [Diverge: 옵션 생성]
                           ↓
            [가드레일 검사] ─→ [실패] → [Idle로 복귀]
                           ↓
                        [성공]
                           ↓
             [Critique: 비판 생성]
                           ↓
            [Converge: 결정 수렴]
                           ↓
               [HITL Gate: 승인 대기]
                    ↓           ↓
                [승인]      [수정요청]
                    ↓           ↓
                [Done]      [Idle로 복귀]
```

## 데이터 흐름

### 1. YAML 파싱

```
YAML 텍스트
    ↓
js-yaml.load()
    ↓
YAMLRoot 객체
    ↓
검증 (validateScenario)
    ↓
Scenario 객체
```

### 2. 옵션 생성

```
Scenario + Answers
    ↓
generateMockOptions()
    ↓
OptionPlan[]
    ↓
enforceFields() (각 옵션)
    ↓
검증 통과/실패
```

### 3. 비판 및 수렴

```
OptionPlan[]
    ↓
generateMockCritiques()
    ↓
Critique[] (pros, cons, score)
    ↓
generateMockDecision()
    ↓
Decision (최고 점수 옵션 선택)
```

## 주요 유틸리티

### 1. YAML 파서 (`utils/yaml.ts`)

- `parseYAML()`: YAML 텍스트를 Scenario 객체로 변환
- 기본 필드 검증 수행

### 2. 검증 (`utils/validation.ts`)

- `enforceFields()`: 가드레일 검사 (4섹션 필수)
- `validateScenario()`: 시나리오 구조 검증

### 3. Mock Engine (`utils/mockEngine.ts`)

**실제 프로덕션에서는 LLM/RAG API로 대체**

- `generateMockOptions()`: 3개의 전략 옵션 생성
- `generateMockCritiques()`: 장단점 및 점수 생성
- `generateMockDecision()`: 최적 옵션 선택 및 계획 수립

### 4. Journal (`utils/journal.ts`)

- `log()`: 이벤트 기록 (immutable 방식)
- `exportData()`: JSON 파일 다운로드

### 5. Storage (`utils/storage.ts`)

- `saveState()`: localStorage 저장
- `loadState()`: localStorage 복원
- `clearState()`: 상태 초기화

## 가드레일 시스템

### 필수 섹션

각 생성된 옵션은 다음을 반드시 포함:

```typescript
interface OptionPlan {
  assumptions: string[];  // ✅ 최소 1개
  sources: Source[];      // ✅ 최소 1개
  risks: string[];        // ✅ 최소 1개
  metrics: Metric[];      // ✅ 최소 1개
}
```

### 검증 시점

```
옵션 생성 직후
    ↓
enforceFields(option)
    ↓
missing 배열 확인
    ↓
비어있지 않으면 → 에러 + Idle로 복귀
비어있으면 → 다음 단계 진행
```

## 저장소 전략

### LocalStorage 키

- `dacc_mvp_state_v1`: 전체 AppState 저장

### 저장 시점

- 모든 `setState` 호출 후 (useEffect)
- 자동으로 트리거됨

### 복원 시점

- 컴포넌트 마운트 시 (useEffect with [])

## 접근성 고려사항

### 1. 시맨틱 HTML

- `<label>` + `for` 속성으로 폼 연결
- `<button>` 태그 사용
- `role`, `aria-*` 속성 추가

### 2. 키보드 네비게이션

- Tab 순서 자연스럽게 흐름
- Enter/Space로 버튼 활성화
- Escape로 모달 닫기 (향후)

### 3. 스크린 리더

- `aria-label` 제공
- `aria-describedby`로 오류 메시지 연결
- `aria-valuenow/min/max`로 진행률 표시

## 성능 최적화

### 1. 번들 크기

- Tailwind JIT 모드: 사용하는 클래스만 포함
- Lucide React: 트리셰이킹 지원
- 목표: < 300KB (gzip)

### 2. 렌더링 최적화

- 컴포넌트 분리로 불필요한 리렌더 방지
- `React.memo` (필요시)
- 큰 리스트는 가상 스크롤 (향후)

### 3. 디바운싱

- YAML 입력: 300ms 디바운스 (향후 개선)

## 확장 포인트

### 백엔드 연동 준비

현재 Mock Engine을 다음과 같이 대체 가능:

```typescript
// Before
import { generateMockOptions } from './utils/mockEngine';

// After
import { generateOptions } from './api/llm';

// API 호출
const options = await generateOptions(scenario, answers);
```

### 인터페이스 정의

```typescript
interface LLMAdapter {
  generateOptions(scenario: Scenario, answers: Record<string, string>): Promise<OptionPlan[]>;
  generateCritiques(options: OptionPlan[]): Promise<Critique[]>;
  convergeDecision(options: OptionPlan[], critiques: Critique[]): Promise<Decision>;
}
```

### 플러그인 아키텍처 (향후)

```typescript
interface DAACPlugin {
  name: string;
  beforeDiverge?: (scenario: Scenario) => void;
  afterDiverge?: (options: OptionPlan[]) => OptionPlan[];
  beforeCritique?: (options: OptionPlan[]) => void;
  afterCritique?: (critiques: Critique[]) => Critique[];
}
```

## 테스트 전략 (향후)

### 단위 테스트

- `parseYAML()`: 다양한 YAML 입력
- `enforceFields()`: 가드레일 케이스
- `log()`: Journal 추가

### 통합 테스트

- 버튼 클릭 → 상태 전이
- YAML 검증 → 실행 → 결과 렌더

### E2E 테스트 (Playwright)

```typescript
test('complete DACC flow', async ({ page }) => {
  await page.goto('/');
  await page.fill('textarea', VALID_YAML);
  await page.click('button:has-text("검증")');
  await page.click('button:has-text("실행")');
  await expect(page.locator('.options')).toBeVisible();
});
```

## 보안 고려사항

### 1. XSS 방지

- React의 기본 escaping 활용
- `dangerouslySetInnerHTML` 사용 안 함

### 2. 데이터 격리

- localStorage는 도메인별로 격리
- 민감 정보 입력 금지 안내

### 3. CSP (배포 시)

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; script-src 'self' 'unsafe-inline'">
```

## 배포 전략

### 정적 호스팅

```bash
npm run build
# dist/ 폴더를 배포
```

### 추천 플랫폼

- **Vercel**: 무료, 자동 배포
- **Netlify**: 무료, 간편 설정
- **GitHub Pages**: 무료, Git 연동

### 환경 변수 (향후)

```env
VITE_API_URL=https://api.example.com
VITE_LLM_PROVIDER=openai
```

## 모니터링 (향후)

### 클라이언트 오류 추적

```typescript
window.addEventListener('error', (event) => {
  // 오류 리포팅 서비스로 전송
  console.error('Unhandled error:', event.error);
});
```

### 사용자 행동 분석

- 어느 단계에서 이탈이 많은가?
- 평균 완료 시간은?
- 가장 많이 사용되는 기능은?

---

이 아키텍처는 MVP 단계이며, 실제 프로덕션 환경에서는 백엔드 API, 인증, 권한 관리 등이 추가되어야 합니다.


