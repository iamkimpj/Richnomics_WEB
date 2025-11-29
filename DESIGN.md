# Landnomics 디자인 시스템

## 개요

Landnomics는 **모던하고 미니멀한 SaaS 스타일**의 디자인을 사용합니다.
부동산과 경제 정보를 전달하는 전문적이고 신뢰감 있는 느낌을 제공합니다.

---

## 디자인 철학

- ✅ **깔끔하고 전문적** - 불필요한 요소 제거, 핵심 정보 강조
- ✅ **사용자 친화적** - 직관적인 UI/UX
- ✅ **인터랙티브** - 호버, 클릭 등 피드백 제공
- ✅ **반응형** - 모든 디바이스에서 최적화
- ✅ **일관성** - 통일된 디자인 시스템

---

## 색상 팔레트

### Primary Colors (주요 색상)
```scss
$primary: #2563eb        // 파란색 (버튼, 링크, 강조)
$primary-dark: #1d4ed8   // 진한 파란색 (호버)
$primary-light: #3b82f6  // 밝은 파란색

$secondary: #10b981      // 초록색 (성공, 긍정)
$secondary-dark: #059669
$secondary-light: #34d399
```

### Gradient Colors (그라데이션)
```scss
$gradient-purple-start: #667eea
$gradient-purple-end: #764ba2
// 사용: linear-gradient(135deg, $gradient-purple-start 0%, $gradient-purple-end 100%)
```

### Text Colors (텍스트 색상)
```scss
$text-primary: #1f2937      // 주요 텍스트 (헤딩, 중요 정보)
$text-secondary: #6b7280    // 보조 텍스트 (설명, 부가 정보)
$text-tertiary: #9ca3af     // 3차 텍스트 (비활성, 힌트)
$text-white: #ffffff        // 흰색 텍스트
```

### Background Colors (배경 색상)
```scss
$background: #ffffff           // 기본 배경
$background-secondary: #f9fafb // 보조 배경
$background-tertiary: #f3f4f6  // 3차 배경
```

### Border & Divider Colors (테두리 및 구분선)
```scss
$border-color: #e5e7eb      // 기본 테두리
$border-light: #f3f4f6      // 밝은 테두리
$border-dark: #d1d5db       // 진한 테두리
```

### Status Colors (상태 색상)
```scss
$success: #10b981   // 성공
$warning: #f59e0b   // 경고
$error: #ef4444     // 에러
$info: #3b82f6      // 정보
```

---

## 타이포그래피

### Font Family
```scss
font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
             'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 
             'Helvetica Neue', sans-serif;
```

**Pretendard 폰트**
- 제작: 길형진 (orioncactus)
- 라이선스: SIL 오픈 폰트 라이선스 (상업적 사용 가능)
- 굵기: 9가지 (100-900)
- 출처: https://noonnu.cc/font_page/694
- 특징: 한글 가독성이 뛰어나고 현대적인 고딕 폰트

### Font Sizes (폰트 크기)
```scss
$font-size-xs: 12px      // 작은 텍스트
$font-size-sm: 14px      // 작은 본문
$font-size-base: 16px    // 기본 본문
$font-size-lg: 18px      // 큰 본문
$font-size-xl: 20px      // h3
$font-size-2xl: 24px     // h2 서브
$font-size-3xl: 30px     // h2
$font-size-4xl: 36px     // h1 서브
$font-size-5xl: 48px     // h1
```

### Font Weights (폰트 굵기)
```scss
$font-weight-normal: 400    // 일반
$font-weight-medium: 500    // 중간
$font-weight-semibold: 600  // 약간 굵게
$font-weight-bold: 700      // 굵게
```

### Line Heights (줄 간격)
```scss
$line-height-tight: 1.25
$line-height-normal: 1.5
$line-height-relaxed: 1.75
```

---

## Spacing (간격)

### Spacing Scale
```scss
$spacing-xs: 4px      // 0.25rem
$spacing-sm: 8px      // 0.5rem
$spacing-md: 16px     // 1rem
$spacing-lg: 24px     // 1.5rem
$spacing-xl: 32px     // 2rem
$spacing-2xl: 48px    // 3rem
$spacing-3xl: 64px    // 4rem
$spacing-4xl: 96px    // 6rem
```

### Padding/Margin 사용 가이드
- **xs (4px)**: 작은 요소 내부 간격
- **sm (8px)**: 텍스트와 아이콘 사이
- **md (16px)**: 카드 내부 요소 간격
- **lg (24px)**: 섹션 내부 요소 간격
- **xl (32px)**: 카드 패딩
- **2xl (48px)**: 섹션 간격
- **3xl (64px)**: 히어로 섹션 패딩

---

## Border Radius (모서리 둥글기)

```scss
$border-radius-sm: 4px
$border-radius-md: 8px
$border-radius-lg: 12px
$border-radius-xl: 16px
$border-radius-full: 9999px  // 완전한 원형
```

### 사용 예시
- **버튼**: 8px
- **카드**: 12px
- **히어로 섹션**: 16px
- **아바타/배지**: 9999px

---

## Shadows (그림자)

```scss
$shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
$shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
$shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
$shadow-hover: 0 10px 25px rgba(0, 0, 0, 0.1);  // 호버 효과용
```

---

## Breakpoints (반응형 중단점)

```scss
$breakpoint-xs: 0px       // 모바일 (기본)
$breakpoint-sm: 576px     // 모바일 가로
$breakpoint-md: 768px     // 태블릿
$breakpoint-lg: 1024px    // 데스크탑
$breakpoint-xl: 1280px    // 큰 데스크탑
$breakpoint-xxl: 1536px   // 초대형 데스크탑
```

### Container Max Widths
```scss
sm: 540px
md: 720px
lg: 960px
xl: 1140px
xxl: 1320px
```

---

## 컴포넌트별 디자인 가이드

### 1. 카드 (Card)
```scss
background: white;
border: 1px solid $border-color;
border-radius: $border-radius-lg;
padding: $spacing-xl;
transition: all 0.3s;

&:hover {
  box-shadow: $shadow-hover;
  transform: translateY(-4px);
}
```

### 2. 버튼 (Button)
```scss
// Primary Button
background-color: $primary;
color: white;
padding: 12px 24px;
border-radius: $border-radius-md;
font-weight: $font-weight-medium;
transition: all 0.2s;

&:hover {
  background-color: $primary-dark;
  transform: translateY(-2px);
}
```

### 3. 히어로 섹션 (Hero Section)
```scss
background: linear-gradient(135deg, $gradient-purple-start 0%, $gradient-purple-end 100%);
border-radius: $border-radius-xl;
padding: $spacing-3xl 0;
text-align: center;
color: white;
```

### 4. 그리드 시스템
- **12 컬럼 시스템**
- **Gutter**: 24px (기본)
- **반응형 브레이크포인트** 사용

---

## 애니메이션 & 트랜지션

### 트랜지션 타이밍
```scss
$transition-fast: 0.15s;
$transition-base: 0.2s;
$transition-slow: 0.3s;
```

### 이징 함수
```scss
$ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
$ease-out: cubic-bezier(0.0, 0, 0.2, 1);
```

### 호버 효과 패턴
1. **카드**: 위로 4px 이동 + 그림자
2. **버튼**: 위로 2px 이동 + 색상 변경
3. **링크**: 색상 변경만

---

## Z-Index 레이어

```scss
$z-index-dropdown: 1000;
$z-index-sticky: 1020;
$z-index-fixed: 1030;
$z-index-modal-backdrop: 1040;
$z-index-modal: 1050;
$z-index-popover: 1060;
$z-index-tooltip: 1070;
```

---

## 레이아웃 구조

### 페이지 구조
```
┌─────────────────────────────┐
│         Header              │ (sticky, z-index: 100)
├─────────────────────────────┤
│                             │
│         Main Content        │ (max-width + padding)
│                             │
├─────────────────────────────┤
│         Footer              │
└─────────────────────────────┘
```

### 섹션 간격
- 섹션 사이: 48px (모바일: 32px)
- 컨테이너 패딩: 24px

---

## 아이콘 & 이미지

### 아이콘
- **스타일**: 이모지 또는 SVG
- **크기**: 24px, 32px, 48px
- **색상**: Primary 또는 Text colors 사용

### 이미지
- **Border Radius**: 8px~12px
- **Aspect Ratio**: 16:9 (일반), 1:1 (프로필)
- **로딩**: Lazy loading 적용

---

## 접근성 (Accessibility)

- ✅ 충분한 색상 대비 (WCAG AA 준수)
- ✅ 포커스 상태 표시
- ✅ 키보드 내비게이션 지원
- ✅ 의미있는 HTML 태그 사용
- ✅ Alt 텍스트 제공

---

## 다크 모드 (향후 지원 예정)

현재는 라이트 모드만 지원하며, 추후 다크 모드 추가 예정

---

## 참고사항

### 스타일 시스템 구조
- `src/styles/theme.ts` - 모든 디자인 토큰 정의 (단일 진실의 원천)
- `src/styles/cssVariables.ts` - Theme을 CSS Variables로 변환
- `src/styles/GlobalStyles.ts` - 전역 스타일 + Pretendard 폰트
- `src/styles/styled.d.ts` - TypeScript 타입 정의

### 스타일 작성 방법
**✅ 권장: CSS Variables 사용**
```typescript
const Button = styled.button`
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
`;
```

**장점:**
- 간결하고 읽기 쉬움
- 빠른 성능 (런타임 연산 없음)
- 개발자 도구에서 쉽게 디버깅
- 표준 CSS 문법

**🔄 필요시: Theme Props**
```typescript
// 동적 값이 필요한 경우 (예: 반응형 브레이크포인트)
const Box = styled.div`
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: var(--spacing-lg);
  }
`;
```

### 네이밍 컨벤션
- 컴포넌트: PascalCase (예: `FeatureCard`)
- 변수/함수: camelCase (예: `primaryColor`)
- CSS Variables: kebab-case (예: `--color-primary`)

