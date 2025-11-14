# 빠른 시작 가이드

## 1단계: 설치

```bash
npm install
```

## 2단계: 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 을 열면 애플리케이션이 실행됩니다.

## 3단계: 첫 번째 시나리오 실행

### ✅ 기본 시나리오 사용하기

애플리케이션을 열면 이미 샘플 YAML이 로드되어 있습니다:

1. **검증 버튼 클릭**: YAML 구조 확인
2. **질문에 답변**:
   - 사용목적: "진단보조" 선택
   - 유사제품 2개: "CADx 제품 A, CADx 제품 B" 입력
3. **실행 버튼 클릭**: DACC 프로세스 시작

### 📊 결과 확인

우측 패널의 탭에서:

- **옵션 탭**: 3개의 전략 옵션 확인
  - 각 옵션은 가정, 출처, 리스크, 지표를 포함
- **비판 탭**: 각 옵션의 장단점 및 점수
- **결정 탭**: 최고 점수 옵션과 실행 계획

### ✔️ HITL 승인

결정 탭에서:
- **승인 버튼**: 프로세스 완료
- **수정 요청**: 사유를 입력하고 처음부터 다시

### 📝 감사 기록

하단의 Journal 패널에서:
- 모든 단계가 시간순으로 기록됨
- **JSON 내보내기** 버튼으로 다운로드 가능

## 4단계: 커스텀 시나리오 작성

샘플 파일 `sample-scenario.yaml`을 참고하여 자신만의 시나리오를 작성할 수 있습니다:

```yaml
scenario:
  id: my_scenario
  title: "나만의 시나리오"
  objectives:
    - "목표 1"
    - "목표 2"
  metadata:
    domain: "도메인"
    jurisdiction: "KR"
  questions:
    - id: q1
      type: select
      text: "질문 1"
      choices: ["선택1", "선택2", "선택3"]
```

## 💡 팁

- **Auto-Advance 켜기**: 각 단계를 자동으로 진행
- **새로고침해도 안전**: 모든 상태가 localStorage에 자동 저장
- **민감정보 입력 금지**: 이 도구는 교육 및 데모 목적입니다

## 🐛 문제 해결

### YAML 파싱 오류
- YAML 문법 확인 (들여쓰기, 콜론 등)
- 필수 필드 확인: `scenario.title`, `scenario.id`

### 가드레일 위반
- 각 옵션은 4가지 섹션 필수:
  - assumptions
  - sources
  - risks
  - metrics

### 상태 초기화
- 브라우저 개발자도구 → Application → Local Storage → `dacc_mvp_state_v1` 삭제

## 🚀 프로덕션 빌드

```bash
npm run build
npm run preview
```

빌드 결과는 `dist` 폴더에 생성됩니다.

## 📚 더 알아보기

- [전체 README](README.md)
- [샘플 시나리오](sample-scenario.yaml)
- [요구사항 문서](요구사항 문서 참조)

---

즐거운 개발 되세요! 🎉


