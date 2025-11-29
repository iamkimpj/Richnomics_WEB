# 스타일 시스템 사용 가이드

## 파일 구조

```
src/styles/
├── GlobalStyles.ts     # 전역 스타일 + Pretendard 폰트
├── cssVariables.ts     # CSS Variables 정의 (theme → CSS Custom Properties)
├── theme.ts           # Styled Components 테마 시스템 (디자인 토큰)
├── styled.d.ts        # TypeScript 타입 정의
└── README.md         # 이 파일
```

## 스타일 작성 방법

### ✅ 권장: CSS Variables 사용 (간결함)

CSS Variables를 사용하면 가장 간결하고 읽기 쉬운 코드를 작성할 수 있습니다.

```typescript
import styled from 'styled-components';

const Button = styled.button`
  background-color: var(--color-primary);
  color: var(--color-text-white);
  padding: var(--spacing-md) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-medium);
  transition: all var(--transition-base) var(--easing-in-out);
  
  &:hover {
    background-color: var(--color-primary-dark);
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }
`;
```

**장점:**
- ✅ 간결하고 읽기 쉬움
- ✅ 표준 CSS 문법
- ✅ 개발자 도구에서 쉽게 확인
- ✅ 빠른 성능 (런타임 연산 없음)

### 🔄 대안: Theme Props 사용 (동적 값 필요시)

동적으로 값을 계산해야 하는 경우에만 theme props를 사용하세요.

```typescript
const Button = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.md};
`;
```

### 2. 반응형 디자인

미디어 쿼리는 theme.breakpoints를 사용하세요.

```typescript
import styled from 'styled-components';

const ResponsiveBox = styled.div`
  font-size: var(--font-size-base);
  padding: var(--spacing-md);
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: var(--font-size-lg);
    padding: var(--spacing-lg);
  }
  
  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: var(--font-size-xl);
    padding: var(--spacing-xl);
  }
`;
```

또는 `media` 헬퍼 사용:

```typescript
import { media } from '@/styles/theme';

const ResponsiveBox = styled.div`
  font-size: var(--font-size-base);
  
  ${media.md} {
    font-size: var(--font-size-lg);
  }
  
  ${media.lg} {
    font-size: var(--font-size-xl);
  }
`;
```

### 3. 그라데이션 사용

CSS Variables로 그라데이션도 간단합니다.

```typescript
const Hero = styled.section`
  background: linear-gradient(135deg, 
    var(--color-gradient-purple-start) 0%, 
    var(--color-gradient-purple-end) 100%
  );
`;

// 또는 gradients 헬퍼 사용
import { gradients } from '@/styles/theme';

const Hero = styled.section`
  background: ${gradients.purple};
`;
```

### 4. Props를 사용한 동적 스타일

```typescript
const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-medium);
  
  ${({ $variant }) =>
    $variant === 'secondary'
      ? `
        background-color: var(--color-background-secondary);
        color: var(--color-text-primary);
        border: var(--border-width-thin) solid var(--color-border);
      `
      : `
        background-color: var(--color-primary);
        color: var(--color-text-white);
        border: none;
      `
  }
`;
```

## CSS Variables 레퍼런스

모든 디자인 토큰은 CSS Variables로 사용할 수 있습니다.

### Colors (색상)
```css
var(--color-primary)              /* 주요 색상 */
var(--color-primary-dark)         /* 진한 주요 색상 */
var(--color-secondary)            /* 보조 색상 */
var(--color-text-primary)         /* 주요 텍스트 */
var(--color-text-secondary)       /* 보조 텍스트 */
var(--color-background)           /* 배경 */
var(--color-border)               /* 테두리 */
var(--color-success)              /* 성공 상태 */
var(--color-warning)              /* 경고 상태 */
var(--color-error)                /* 에러 상태 */
```

### Typography (타이포그래피)
```css
var(--font-base)                  /* 기본 폰트 */
var(--font-monospace)             /* 고정폭 폰트 */
var(--font-size-xs) ~ var(--font-size-6xl)  /* 폰트 크기 */
var(--font-weight-light) ~ var(--font-weight-extrabold) /* 굵기 */
var(--line-height-tight) ~ var(--line-height-loose) /* 줄 간격 */
var(--letter-spacing-tight) ~ var(--letter-spacing-widest) /* 자간 */
```

### Spacing (간격)
```css
var(--spacing-xs)                 /* 4px */
var(--spacing-sm)                 /* 8px */
var(--spacing-md)                 /* 16px */
var(--spacing-lg)                 /* 24px */
var(--spacing-xl)                 /* 32px */
var(--spacing-2xl)                /* 48px */
var(--spacing-3xl)                /* 64px */
```

### Other (기타)
```css
var(--radius-sm) ~ var(--radius-full)     /* Border radius */
var(--shadow-xs) ~ var(--shadow-2xl)      /* 그림자 */
var(--transition-fast) ~ var(--transition-slower) /* 트랜지션 */
var(--easing-in-out)              /* 이징 함수 */
var(--z-modal)                    /* Z-index */
var(--opacity-50)                 /* 투명도 */
var(--icon-size-md)               /* 아이콘 크기 */
```

## TypeScript 지원

브레이크포인트 등 일부 값은 여전히 theme props가 필요합니다:

```typescript
const Box = styled.div`
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    /* 반응형 스타일 */
  }
`;
```

## 새 디자인 토큰 추가

`src/styles/theme.ts` 파일을 수정하여 새로운 디자인 토큰을 추가할 수 있습니다.

```typescript
// theme.ts
export const theme = {
  colors: {
    // 기존 색상...
    accent: '#ff6b6b',  // 새 색상 추가
  },
  // ...
};
```

추가 후 즉시 모든 컴포넌트에서 사용 가능합니다.

```typescript
const AccentText = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;
```

## 모범 사례

### ✅ 좋은 예 - CSS Variables 사용

```typescript
const Card = styled.div`
  background: var(--color-background);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  border: var(--border-width-thin) solid var(--color-border);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base) var(--easing-in-out);
`;
```

**장점:**
- 간결하고 읽기 쉬움
- 표준 CSS 문법
- 빠른 성능

### ⚠️ 필요한 경우만 - Theme Props

```typescript
// 반응형 브레이크포인트 등 동적 값이 필요한 경우
const Box = styled.div`
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: var(--spacing-lg);
  }
`;
```

### ❌ 나쁜 예 - 하드코딩

```typescript
const Card = styled.div`
  background: #ffffff;
  padding: 32px;
  border-radius: 12px;
`;
```

## 빠른 참조

### 자주 사용하는 CSS Variables

```css
/* 색상 */
var(--color-primary)
var(--color-text-primary)
var(--color-background)
var(--color-border)

/* 간격 */
var(--spacing-sm)    /* 8px */
var(--spacing-md)    /* 16px */
var(--spacing-lg)    /* 24px */
var(--spacing-xl)    /* 32px */

/* 타이포그래피 */
var(--font-size-base)        /* 16px */
var(--font-size-lg)          /* 18px */
var(--font-weight-medium)    /* 500 */
var(--font-weight-bold)      /* 700 */

/* 모서리 */
var(--radius-md)     /* 8px */
var(--radius-lg)     /* 12px */

/* 그림자 & 애니메이션 */
var(--shadow-md)
var(--transition-base)
var(--easing-in-out)
```

## 참고

- 전체 디자인 시스템 문서: [DESIGN.md](../../../DESIGN.md)
- **우선순위:** CSS Variables > Theme Props > 하드코딩 ❌
- 새로운 디자인 토큰이 필요하면:
  1. `theme.ts`에 값 추가
  2. `cssVariables.ts`에 CSS Variable 매핑 추가
  3. 자동으로 모든 컴포넌트에서 사용 가능

