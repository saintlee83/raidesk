# 설치 및 실행 가이드

## 🎯 시작하기 전에

이 프로젝트는 다음을 필요로 합니다:
- **Node.js** 20 이상
- **npm** 10 이상 (Node.js와 함께 설치됨)

## 📥 1단계: Node.js 설치 확인

터미널에서 다음 명령어를 실행하세요:

```bash
node --version
npm --version
```

출력 예시:
```
v20.10.0
10.2.3
```

**Node.js가 없다면?**
- [nodejs.org](https://nodejs.org)에서 LTS 버전 다운로드
- 설치 후 터미널 재시작

## 📦 2단계: 의존성 설치

프로젝트 디렉토리에서:

```bash
npm install
```

이 과정은 1-2분 소요됩니다. 다음 패키지들이 설치됩니다:

### 운영 의존성
- `react` (18.2.0) - UI 라이브러리
- `react-dom` (18.2.0) - React DOM 렌더러
- `js-yaml` (4.1.0) - YAML 파서
- `framer-motion` (10.16.16) - 애니메이션 라이브러리
- `lucide-react` (0.294.0) - 아이콘 라이브러리

### 개발 의존성
- `vite` (5.0.8) - 빌드 도구
- `typescript` (5.2.2) - TypeScript 컴파일러
- `tailwindcss` (3.3.6) - CSS 프레임워크
- `eslint` - 코드 린터
- 기타 타입 정의 및 플러그인

## 🚀 3단계: 개발 서버 실행

```bash
npm run dev
```

출력:
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

브라우저에서 http://localhost:5173 을 열면 애플리케이션이 실행됩니다!

### 개발 서버 기능
- ⚡ **Hot Module Replacement (HMR)**: 파일 수정 시 자동 새로고침
- 🔍 **TypeScript 타입 체크**: 실시간 타입 오류 표시
- 🎨 **Tailwind JIT**: 즉시 스타일 적용

## 🛠️ 사용 가능한 명령어

### 개발
```bash
npm run dev          # 개발 서버 실행 (포트 5173)
```

### 빌드
```bash
npm run build        # 프로덕션 빌드 (dist/ 생성)
npm run preview      # 빌드 결과 미리보기
```

### 코드 품질
```bash
npm run lint         # ESLint 실행
```

## 🌐 4단계: 브라우저에서 확인

개발 서버 실행 후:

1. **http://localhost:5173** 접속
2. 샘플 YAML이 이미 로드되어 있음
3. **검증 버튼** 클릭
4. 질문에 답변 입력
5. **실행 버튼** 클릭
6. 우측 패널에서 결과 확인

## 🔧 문제 해결

### 포트 충돌 (5173 사용 중)

**증상**: `Error: Port 5173 is already in use`

**해결책 1**: 다른 포트 사용
```bash
npm run dev -- --port 3000
```

**해결책 2**: 기존 프로세스 종료
```bash
# Mac/Linux
lsof -ti:5173 | xargs kill

# Windows
netstat -ano | findstr :5173
taskkill /PID [PID번호] /F
```

### node_modules 문제

**증상**: 의존성 오류, 이상한 빌드 에러

**해결책**: 의존성 재설치
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript 오류

**증상**: 빌드 시 타입 오류

**해결책**: TypeScript 재컴파일
```bash
npm run build -- --force
```

### 캐시 문제

**증상**: 변경사항이 반영 안 됨

**해결책**: 브라우저 캐시 및 Vite 캐시 삭제
```bash
# Vite 캐시 삭제
rm -rf node_modules/.vite

# 브라우저: Cmd+Shift+R (Mac) 또는 Ctrl+Shift+R (Windows)
```

## 🏗️ 프로덕션 빌드

### 빌드 실행

```bash
npm run build
```

출력:
```
vite v5.0.8 building for production...
✓ 45 modules transformed.
dist/index.html                  0.46 kB │ gzip: 0.30 kB
dist/assets/index-a1b2c3d4.css   8.24 kB │ gzip: 2.15 kB
dist/assets/index-e5f6g7h8.js  142.31 kB │ gzip: 45.67 kB
✓ built in 2.34s
```

### 빌드 결과 확인

```bash
npm run preview
```

### 배포

`dist` 폴더 전체를 정적 호스팅 서비스에 업로드:

#### Vercel
```bash
npm i -g vercel
vercel
```

#### Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

#### GitHub Pages
```bash
# .github/workflows/deploy.yml 설정 필요
git push origin main
```

## 📱 모바일에서 테스트

### 같은 네트워크의 모바일 기기

```bash
npm run dev -- --host
```

출력:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.100:5173/
```

모바일 브라우저에서 Network 주소로 접속하세요.

## 🧪 개발 팁

### 1. VSCode 추천 확장

- **ESLint**: 실시간 린팅
- **Prettier**: 코드 포맷팅
- **Tailwind CSS IntelliSense**: Tailwind 자동완성
- **TypeScript**: 타입 체크

### 2. 핫키

- `Cmd/Ctrl + S`: 저장 (자동 새로고침)
- `Cmd/Ctrl + Shift + P`: VSCode 명령 팔레트
- `F12`: 브라우저 개발자 도구

### 3. 디버깅

브라우저 개발자 도구:
- **Console**: 로그 및 오류 확인
- **React DevTools**: 컴포넌트 상태 확인
- **Application > Local Storage**: 저장된 상태 확인

### 4. 상태 초기화

브라우저 개발자 도구 > Application > Local Storage > `dacc_mvp_state_v1` 삭제 후 새로고침

## 📚 다음 단계

프로젝트 실행 후:

1. [QUICKSTART.md](QUICKSTART.md) - 기본 사용법 익히기
2. [ARCHITECTURE.md](ARCHITECTURE.md) - 구조 이해하기
3. [CONTRIBUTING.md](CONTRIBUTING.md) - 기여 방법 알아보기
4. [sample-scenario.yaml](sample-scenario.yaml) - 예제 살펴보기

## ❓ 도움이 필요하신가요?

- GitHub Issues에 질문 올리기
- README.md의 문의 섹션 참고

---

**설치 완료!** 이제 개발을 시작하세요! 🚀


