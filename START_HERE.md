# 🎉 RAiDesk 프로젝트에 오신 것을 환영합니다!

이 프로젝트는 DACC (Diverge → Critique → Converge) 프로세스를 구현한 
**완전히 동작하는 프론트엔드 애플리케이션**입니다.

## 🚀 바로 시작하기 (30초)

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 열기

## 📖 문서 가이드

### 처음 사용하시나요?
👉 **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - 설치 및 실행 가이드 (5분)
👉 **[QUICKSTART.md](QUICKSTART.md)** - 기본 사용법 (5분)

### 프로젝트 이해하기
👉 **[README.md](README.md)** - 전체 개요 및 기능
👉 **[ARCHITECTURE.md](ARCHITECTURE.md)** - 시스템 설계 및 구조
👉 **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - 구현 내역 요약

### 개발에 참여하고 싶으신가요?
👉 **[CONTRIBUTING.md](CONTRIBUTING.md)** - 기여 가이드

### 예제 보기
👉 **[sample-scenario.yaml](sample-scenario.yaml)** - 실제 사용 예시

## 🎯 이 프로젝트는 무엇인가요?

RAiDesk는 **규제 관련 의사결정을 지원**하는 도구입니다.

### 주요 기능

```
┌─────────────────────────────────────────────┐
│  1. YAML로 시나리오 작성                     │
│     └─ 질문, 목표, 제약사항 정의             │
├─────────────────────────────────────────────┤
│  2. Diverge: 여러 전략 옵션 생성             │
│     └─ 가정, 출처, 리스크, 지표 자동 생성    │
├─────────────────────────────────────────────┤
│  3. Critique: 각 옵션 평가                   │
│     └─ 장단점 분석 + 점수 부여               │
├─────────────────────────────────────────────┤
│  4. Converge: 최적 옵션 선택                 │
│     └─ 실행 계획 수립                        │
├─────────────────────────────────────────────┤
│  5. HITL Gate: 사람의 최종 승인              │
│     └─ 승인 또는 수정 요청                   │
├─────────────────────────────────────────────┤
│  6. 감사 추적: 모든 과정 기록                │
│     └─ JSON으로 내보내기                     │
└─────────────────────────────────────────────┘
```

## 🏗️ 기술 스택

- **프론트엔드**: React 18 + TypeScript
- **빌드**: Vite
- **스타일**: Tailwind CSS
- **아이콘**: Lucide React
- **파싱**: js-yaml
- **저장소**: localStorage (브라우저 내장)

**백엔드 없음!** 완전히 클라이언트에서만 동작합니다.

## 📂 프로젝트 구조 (간단 버전)

```
raidesk/
├── src/
│   ├── App.tsx                 # 메인 앱 (여기서 시작!)
│   ├── components/             # UI 컴포넌트
│   ├── types/                  # TypeScript 타입
│   └── utils/                  # 유틸리티 함수
├── public/                     # 정적 파일
├── README.md                   # 프로젝트 개요
├── QUICKSTART.md               # 빠른 시작
├── SETUP_GUIDE.md              # 설치 가이드
└── package.json                # 의존성
```

## 🎓 학습 리소스

이 프로젝트를 통해 배울 수 있는 것:

- ✅ React 18 + TypeScript 실전
- ✅ 복잡한 상태 관리 (State Machine)
- ✅ Tailwind CSS 스타일링
- ✅ localStorage 활용
- ✅ YAML 파싱 및 검증
- ✅ 접근성 (A11y) 구현

## 🤔 자주 묻는 질문

### Q: 백엔드가 필요한가요?
**A**: 아니요! 완전히 브라우저에서만 동작합니다.

### Q: 데이터는 어디에 저장되나요?
**A**: 브라우저의 localStorage에 저장됩니다. (서버 전송 없음)

### Q: 민감한 데이터를 입력해도 되나요?
**A**: 아니요! 이 도구는 교육/데모 목적입니다.

### Q: 실제 LLM과 연결할 수 있나요?
**A**: 현재는 mock 엔진이지만, 향후 확장 가능합니다. 
ARCHITECTURE.md의 "확장 포인트" 참고.

### Q: 상태를 초기화하려면?
**A**: 브라우저 개발자도구 > Application > Local Storage > 
`dacc_mvp_state_v1` 삭제

## 🎯 다음 단계

### 1단계: 설치 및 실행
```bash
npm install && npm run dev
```

### 2단계: 기본 플로우 체험
1. 검증 버튼 클릭
2. 질문에 답변
3. 실행 버튼 클릭
4. 결과 확인 (옵션/비판/결정 탭)
5. HITL 승인

### 3단계: 커스텀 시나리오 작성
`sample-scenario.yaml`을 참고하여 직접 작성

### 4단계: 코드 탐색
`src/App.tsx`부터 시작하여 컴포넌트 구조 이해

## 📚 권장 읽기 순서

1. ✅ **START_HERE.md** ← 지금 여기
2. 📖 [SETUP_GUIDE.md](SETUP_GUIDE.md) - 설치
3. 🚀 [QUICKSTART.md](QUICKSTART.md) - 사용법
4. 📘 [README.md](README.md) - 전체 개요
5. 🏗️ [ARCHITECTURE.md](ARCHITECTURE.md) - 상세 구조
6. 🤝 [CONTRIBUTING.md](CONTRIBUTING.md) - 기여 방법

## 💡 팁

- **Auto-Advance 켜기**: 자동으로 다음 단계 진행
- **새로고침 OK**: 상태가 자동 저장됨
- **JSON 내보내기**: 감사 로그 다운로드 가능
- **F12**: 개발자 도구로 상태 확인

## 🆘 도움이 필요하신가요?

1. **설치 문제**: [SETUP_GUIDE.md](SETUP_GUIDE.md) 문제 해결 섹션
2. **사용법**: [QUICKSTART.md](QUICKSTART.md)
3. **버그 리포트**: GitHub Issues
4. **기능 제안**: GitHub Discussions

## 🎉 시작하기

준비되셨나요? 다음 명령어를 실행하세요:

```bash
npm install
npm run dev
```

그리고 http://localhost:5173 을 열어보세요!

---

**즐거운 개발 되세요!** 🚀

Made with ❤️ for better regulatory decision making


