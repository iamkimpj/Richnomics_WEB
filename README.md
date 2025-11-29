# Landnomics

부동산과 경제 관련 정보를 제공하는 웹사이트

## 기술 스택

- **Frontend Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: Zustand
- **Styling**: Styled Components + Sass
- **Grid System**: 12-Column Responsive Grid
- **Date Library**: Day.js

## 시작하기

### 설치

```bash
npm install
```

### 환경 변수 설정

1. `.env.example` 파일을 복사하여 `.env` 파일을 생성합니다:

```bash
cp .env.example .env
```

2. `.env` 파일을 열어 필요한 환경 변수를 설정합니다.

**환경 변수 목록:**

- `VITE_API_URL`: API 서버 주소
- `VITE_APP_TITLE`: 앱 제목
- `VITE_APP_VERSION`: 앱 버전
- `VITE_ENV`: 환경 (development/production)

**주의사항:**
- Vite에서 클라이언트 코드에서 사용할 환경 변수는 반드시 `VITE_` 접두사로 시작해야 합니다.
- `.env` 파일은 Git에 커밋되지 않습니다 (`.gitignore`에 포함됨).

### 개발 서버 실행

**개발 모드:**
```bash
npm run dev
```
기본적으로 `.env` 파일과 `.env.development` 파일을 사용합니다.

**프로덕션 모드:**
```bash
npm run dev -- --mode production
```
`.env.production` 파일을 사용합니다.

### 빌드

**개발 빌드:**
```bash
npm run build
```

**프로덕션 빌드:**
```bash
npm run build -- --mode production
```

### 프리뷰

```bash
npm run preview
```

## 디자인 시스템

프로젝트의 디자인 시스템 문서는 [DESIGN.md](./DESIGN.md)를 참고하세요.

- **CSS Variables** - 간결한 스타일 작성
- 색상 팔레트, 타이포그래피, 간격 등 모든 디자인 토큰
- Theme 시스템 및 사용법
- 컴포넌트별 디자인 가이드

### 빠른 시작

```typescript
import styled from 'styled-components';

// CSS Variables 사용 (권장)
const Button = styled.button`
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-base);
`;
```

## 프로젝트 구조

```
landnomics/
├── .env.example        # 환경 변수 템플릿
├── .env               # 로컬 환경 변수 (gitignore)
├── .env.development   # 개발 환경 변수
├── .env.production    # 프로덕션 환경 변수
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.tsx              # 메인 앱 컴포넌트
    ├── main.tsx            # 엔트리 포인트
   ├── components/         # 재사용 가능한 컴포넌트
   │   ├── Button/        # 버튼 컴포넌트
   │   ├── Card/          # 카드 컴포넌트
   │   ├── Grid/          # 그리드 시스템
   │   ├── Layout.tsx     # 레이아웃 컴포넌트
   │   └── README.md      # 컴포넌트 문서
   ├── pages/             # 페이지 컴포넌트
    │   └── Home.tsx       # 홈 페이지
    ├── routes/            # 라우팅 설정
    │   └── index.tsx
    ├── store/             # Zustand 스토어
    │   └── useStore.ts
    ├── config/            # 설정 파일
    │   └── env.ts        # 환경 변수 관리
    └── styles/            # 스타일 파일
        ├── GlobalStyles.ts  # 전역 스타일 + Pretendard 폰트
        ├── cssVariables.ts  # CSS Variables 정의
        ├── theme.ts         # 테마 시스템 (디자인 토큰)
        └── styled.d.ts      # TypeScript 타입 정의
```

