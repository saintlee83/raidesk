# RAiDesk - DACC Process MVP Frontend

RAiDesk는 DACC (Diverge → Critique → Converge) 사고 프로세스를 프론트엔드만으로 검증할 수 있는 MVP 애플리케이션입니다.

## 🎯 주요 기능

- **시나리오 기반 의사결정**: YAML 형식으로 시나리오를 정의하고 질문에 답변
- **옵션 생성 (Diverge)**: 여러 전략적 옵션을 자동 생성
- **비판 분석 (Critique)**: 각 옵션의 장단점과 점수 분석
- **수렴 및 결정 (Converge)**: 최적 옵션 선택 및 실행 계획 수립
- **HITL Gate**: 사람의 최종 승인/수정 요청
- **감사 추적**: 모든 단계를 시간순으로 기록
- **🎨 자동 시각화**: 시나리오, 프로세스, 점수, 일정을 다이어그램으로 표시 ⭐ NEW!
- **로컬 스토리지**: 브라우저에 상태 자동 저장
- **데이터 내보내기**: JSON 형식으로 감사 기록 다운로드

## 🚀 빠른 시작

### 필수 요구사항

- Node.js 20 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

## 📋 사용 방법

### 1. 시나리오 작성

좌측 패널의 YAML 에디터에 시나리오를 작성합니다:

```yaml
scenario:
  id: ra_demo
  title: "AI SaMD 전략 브리핑"
  objectives:
    - "MFDS 대응"
    - "유사제품 2종 비교"
  metadata:
    domain: RA
    jurisdiction: KR
    effective_date: "2025-11-12"
    constraints:
      - "assumptions/sources/risks/metrics 필수"
  questions:
    - id: q1
      type: select
      text: "사용목적"
      choices: ["스크리닝", "진단보조", "치료보조"]
    - id: q2
      type: text
      text: "유사제품 2개"
```

### 2. 검증 및 답변

- **검증 버튼**: YAML 구조와 필수 필드를 확인
- **질문 답변**: 시나리오에 정의된 질문에 답변

### 3. 실행

- **실행 버튼**: DACC 프로세스 시작
- **Auto-Advance**: 자동으로 다음 단계로 진행 (선택 사항)

### 4. 결과 확인

우측 패널의 탭에서 단계별 결과를 확인:

- **옵션 탭**: 생성된 전략 옵션들 (Assumptions, Sources, Risks, Metrics 포함)
- **비판 탭**: 각 옵션의 장단점 및 점수
- **결정 탭**: 최종 선택된 옵션과 실행 계획

### 5. HITL 승인

결정 탭에서:
- **승인**: 프로세스 완료 (Done 단계로 이동)
- **수정 요청**: 처음부터 다시 시작 (Idle 단계로 복귀)

### 6. 감사 기록

- 하단의 Journal 패널에서 모든 이벤트 확인
- **JSON 내보내기** 버튼으로 기록 다운로드

## 🏗️ 기술 스택

- **프레임워크**: React 18 + TypeScript
- **빌드 도구**: Vite
- **스타일링**: Tailwind CSS
- **아이콘**: Lucide React
- **파서**: js-yaml
- **시각화**: Mermaid.js ⭐ NEW!
- **상태 관리**: React useState + localStorage

## 📁 프로젝트 구조

```
raidesk/
├── src/
│   ├── components/
│   │   ├── ui/              # 재사용 가능한 UI 컴포넌트
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Tabs.tsx
│   │   ├── ExecutionPanel.tsx
│   │   ├── Header.tsx
│   │   ├── JournalPanel.tsx
│   │   ├── ScenarioEditor.tsx
│   │   └── Stepper.tsx
│   ├── types/
│   │   └── index.ts         # TypeScript 타입 정의
│   ├── utils/
│   │   ├── journal.ts       # 감사 기록 헬퍼
│   │   ├── mockEngine.ts    # 모의 옵션/비판 생성
│   │   ├── storage.ts       # localStorage 관리
│   │   ├── validation.ts    # 가드레일 검증
│   │   └── yaml.ts          # YAML 파싱
│   ├── App.tsx              # 메인 애플리케이션
│   ├── main.tsx             # 엔트리 포인트
│   └── index.css            # 글로벌 스타일
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🔒 보안 및 프라이버시

⚠️ **중요**: 이 애플리케이션은 완전히 클라이언트 사이드에서 동작합니다.

- 네트워크 통신 없음
- 모든 데이터는 브라우저의 localStorage에만 저장
- **민감정보나 개인정보를 입력하지 마세요**

## ✅ 가드레일 (Guardrails)

각 생성된 옵션은 다음 4가지 섹션을 반드시 포함해야 합니다:

1. **Assumptions** (가정)
2. **Sources** (출처)
3. **Risks** (리스크)
4. **Metrics** (지표)

누락된 섹션이 있으면 실행이 중단되고 오류 메시지가 표시됩니다.

## 📊 상태 머신

```
idle → diverge → critique → converge → gate → done
                                         ↓
                                      (revise)
                                         ↓
                                       idle
```

## 🌐 접근성 (A11y)

- 모든 폼 컨트롤에 `label` 연결
- 키보드 네비게이션 지원
- ARIA 속성 적용
- 색상 대비 4.5:1 이상 준수

## 🚧 향후 확장 계획

현재는 프론트엔드 전용 MVP이며, 향후 다음 기능을 추가할 수 있습니다:

- 백엔드 API 연동 (LLM/RAG)
- 실제 규제 데이터베이스 검색
- 사용자 인증 및 권한 관리
- 팀 협업 기능
- 시나리오 템플릿 카탈로그
- 감사 로그 서버 보관

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능

## 🤝 기여

이슈 및 풀 리퀘스트를 환영합니다!

## 📚 추가 문서

- [빠른 시작 가이드](QUICKSTART.md) - 5분 안에 시작하기
- [시각화 가이드](VISUALIZATION_GUIDE.md) - 다이어그램 활용법 ⭐ NEW!
- [아키텍처 문서](ARCHITECTURE.md) - 시스템 설계 및 구조
- [기여 가이드](CONTRIBUTING.md) - 개발 참여 방법
- [샘플 시나리오](sample-scenario.yaml) - 실제 사용 예시

## 📧 문의

프로젝트 관련 문의사항은 이슈를 통해 남겨주세요.

---

**RAiDesk** - Regulatory AI Decision Support System

Made with ❤️ for better regulatory decision making
