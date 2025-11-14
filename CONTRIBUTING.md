# 기여 가이드

RAiDesk 프로젝트에 기여해 주셔서 감사합니다! 🎉

## 개발 환경 설정

### 필수 조건

- Node.js 20 이상
- npm 또는 yarn
- Git

### 저장소 클론 및 설정

```bash
git clone https://github.com/your-org/raidesk.git
cd raidesk
npm install
npm run dev
```

## 개발 워크플로우

### 1. 브랜치 생성

```bash
git checkout -b feature/your-feature-name
```

브랜치 네이밍 컨벤션:
- `feature/`: 새로운 기능
- `fix/`: 버그 수정
- `docs/`: 문서 변경
- `refactor/`: 리팩토링
- `test/`: 테스트 추가

### 2. 코드 작성

#### 코딩 스타일

- TypeScript strict 모드 준수
- ESLint 규칙 따르기
- 컴포넌트는 함수형으로 작성
- Props는 인터페이스로 정의

#### 예시

```typescript
interface MyComponentProps {
  title: string;
  onAction: () => void;
  className?: string;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onAction,
  className = '',
}) => {
  return (
    <div className={`my-component ${className}`}>
      <h2>{title}</h2>
      <button onClick={onAction}>Action</button>
    </div>
  );
};
```

### 3. 테스트 (향후)

```bash
npm run test
npm run test:e2e
```

### 4. 커밋

커밋 메시지 컨벤션 (Conventional Commits):

```
<type>: <subject>

<body>

<footer>
```

타입:
- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅
- `refactor`: 리팩토링
- `test`: 테스트 추가
- `chore`: 빌드, 패키지 관리

예시:
```bash
git commit -m "feat: Add export to CSV functionality"
git commit -m "fix: Resolve YAML parsing error for nested objects"
git commit -m "docs: Update QUICKSTART with new examples"
```

### 5. Push 및 PR

```bash
git push origin feature/your-feature-name
```

GitHub에서 Pull Request 생성:
- 명확한 제목과 설명 작성
- 관련 이슈 링크
- 스크린샷 첨부 (UI 변경 시)

## 코드 리뷰 프로세스

1. PR 생성 후 자동 CI/CD 실행
2. 최소 1명의 승인 필요
3. 모든 댓글 해결 후 머지

## 이슈 생성

### 버그 리포트

```markdown
## 버그 설명
간단한 버그 설명

## 재현 방법
1. 
2. 
3. 

## 예상 동작


## 실제 동작


## 환경
- OS: 
- 브라우저: 
- Node 버전: 
```

### 기능 제안

```markdown
## 기능 설명


## 동기 및 맥락


## 제안하는 해결책


## 대안
```

## 개발 가이드라인

### 컴포넌트 구조

```
src/components/
├── ui/              # 재사용 가능한 기본 UI
│   ├── Button.tsx
│   └── Card.tsx
├── Header.tsx       # 도메인별 컴포넌트
└── ScenarioEditor.tsx
```

### 유틸리티 함수

```
src/utils/
├── validation.ts    # 검증 로직
├── yaml.ts          # 파싱 로직
└── storage.ts       # 저장소 로직
```

### 타입 정의

- 모든 타입은 `src/types/index.ts`에 정의
- export하여 재사용
- interface 우선, type은 union이나 intersection에만

### 상태 관리

- 단순한 경우: `useState`
- 복잡한 경우: `useReducer` 고려
- 전역 상태: 필요시 Zustand 도입

### 스타일링

- Tailwind CSS 우선
- 커스텀 클래스는 최소화
- 반응형 디자인 필수 (`md:`, `lg:` 등)

### 접근성

- 모든 버튼과 입력에 label 또는 aria-label
- 키보드 네비게이션 테스트
- 색상 대비 4.5:1 이상

## 성능 고려사항

- 큰 리스트는 가상화 고려
- 이미지는 최적화하여 사용
- 불필요한 리렌더링 방지

## 문서화

- 새로운 기능은 README 업데이트
- 복잡한 로직은 주석 추가
- 공개 API는 JSDoc 작성

## 릴리스 프로세스

1. `main` 브랜치에 머지
2. 버전 태그 생성 (Semantic Versioning)
3. 릴리스 노트 작성
4. 배포 (Vercel/Netlify 자동 배포)

## 질문이나 도움이 필요하면?

- GitHub Discussions에 질문 올리기
- 이슈에 `question` 라벨로 생성
- 커뮤니티 채팅방 참여 (향후)

## 행동 강령

- 존중과 배려
- 건설적인 피드백
- 다양성 존중
- 협업 정신

---

다시 한번 기여해 주셔서 감사합니다! 💙


