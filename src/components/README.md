# 컴포넌트 라이브러리

프로젝트 전체에서 재사용 가능한 공통 컴포넌트 모음입니다.

## 구조

```
src/components/
├── Button/           # 버튼 컴포넌트
│   ├── Button.tsx
│   └── index.ts
├── Card/            # 카드 컴포넌트
│   ├── Card.tsx
│   └── index.ts
├── Grid/            # 그리드 시스템
│   ├── Container.tsx
│   ├── Row.tsx
│   ├── Col.tsx
│   └── index.ts
├── Layout.tsx       # 레이아웃 컴포넌트
└── README.md       # 이 파일
```

---

## Button

다양한 스타일과 크기를 지원하는 버튼 컴포넌트

### Import

```typescript
import { Button } from '@/components/Button';
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | 버튼 스타일 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 버튼 크기 |
| `fullWidth` | `boolean` | `false` | 전체 너비 사용 여부 |
| `isLoading` | `boolean` | `false` | 로딩 상태 |
| `disabled` | `boolean` | `false` | 비활성화 상태 |

### 사용 예제

```typescript
// Primary 버튼 (기본)
<Button onClick={handleClick}>클릭</Button>

// Secondary 버튼
<Button variant="secondary" onClick={handleClick}>
  취소
</Button>

// Outline 버튼
<Button variant="outline" onClick={handleClick}>
  더보기
</Button>

// Ghost 버튼
<Button variant="ghost" onClick={handleClick}>
  닫기
</Button>

// 크기 변형
<Button size="sm">작은 버튼</Button>
<Button size="md">중간 버튼</Button>
<Button size="lg">큰 버튼</Button>

// 전체 너비
<Button fullWidth>전체 너비 버튼</Button>

// 로딩 상태
<Button isLoading>로딩 중...</Button>

// 비활성화
<Button disabled>비활성화</Button>
```

### 스타일 가이드

**Primary (주요 액션)**
- 페이지에서 가장 중요한 액션
- 한 화면에 1개만 사용 권장
- 예: 저장, 제출, 확인

**Secondary (보조 액션)**
- Primary의 보조 역할
- 취소, 이전 등

**Outline (3차 액션)**
- 덜 중요한 액션
- 더보기, 필터 등

**Ghost (최소 강조)**
- 아주 작은 액션
- 닫기, 삭제 등

---

## Card

다양한 스타일의 카드 컨테이너 컴포넌트

### Import

```typescript
import { Card } from '@/components/Card';
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'bordered' \| 'elevated' \| 'outline'` | `'default'` | 카드 스타일 |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'xl'` | 내부 패딩 |
| `hoverable` | `boolean` | `false` | 호버 효과 활성화 |

### 사용 예제

```typescript
// 기본 카드
<Card>
  <h3>제목</h3>
  <p>내용</p>
</Card>

// Bordered 카드
<Card variant="bordered">
  내용
</Card>

// Elevated 카드 (그림자)
<Card variant="elevated">
  내용
</Card>

// Outline 카드
<Card variant="outline">
  내용
</Card>

// 호버 효과
<Card hoverable>
  클릭 가능한 카드
</Card>

// 패딩 조절
<Card padding="sm">작은 패딩</Card>
<Card padding="lg">큰 패딩</Card>
<Card padding="none">패딩 없음</Card>

// 조합
<Card variant="elevated" padding="lg" hoverable>
  호버 가능한 큰 카드
</Card>
```

### 스타일 가이드

**Default**
- 일반적인 카드
- 테두리 포함

**Bordered**
- 강조가 필요한 카드
- 명확한 구분이 필요할 때

**Elevated**
- 중요한 정보
- 페이지에서 떠있는 느낌

**Outline**
- 데모나 예제 표시
- 점선 테두리로 구분

---

## Grid

12 컬럼 그리드 시스템

### Import

```typescript
import { Container, Row, Col } from '@/components/Grid';
```

### 사용 예제

```typescript
<Container>
  <Row>
    <Col xs={12} md={6} lg={4}>
      컬럼 1
    </Col>
    <Col xs={12} md={6} lg={4}>
      컬럼 2
    </Col>
    <Col xs={12} md={12} lg={4}>
      컬럼 3
    </Col>
  </Row>
</Container>
```

자세한 내용은 `/grid` 페이지에서 확인하세요.

---

## Layout

전체 페이지 레이아웃 (헤더, 푸터 포함)

### 사용 예제

```typescript
// routes/index.tsx에서 사용
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
</Route>
```

---

## 컴포넌트 작성 가이드

### 1. 파일 구조

```
ComponentName/
├── ComponentName.tsx    # 메인 컴포넌트
├── index.ts            # Export
└── ComponentName.stories.tsx  # Storybook (선택)
```

### 2. TypeScript

모든 컴포넌트는 TypeScript로 작성하고 Props 타입을 export합니다.

```typescript
export interface ButtonProps {
  variant?: 'primary' | 'secondary';
  // ...
}

export default Button;
```

### 3. CSS Variables 사용

하드코딩 대신 CSS Variables를 사용합니다.

```typescript
const StyledButton = styled.button`
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
`;
```

### 4. 접근성

- 시맨틱 HTML 사용
- ARIA 속성 제공
- 키보드 네비게이션 지원

### 5. 반응형

모바일 우선 접근 방식을 사용합니다.

```typescript
const Box = styled.div`
  padding: var(--spacing-md);
  
  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: var(--spacing-lg);
  }
`;
```

---

## 컴포넌트 추가하기

새 컴포넌트를 추가하려면:

1. `src/components/ComponentName/` 폴더 생성
2. `ComponentName.tsx` 파일 작성
3. `index.ts`에서 export
4. 이 README에 문서 추가
5. Home 또는 예제 페이지에서 사용 예제 추가

---

## 참고

- 모든 컴포넌트는 재사용 가능해야 합니다
- 비즈니스 로직은 페이지 컴포넌트에서 처리
- 공통 컴포넌트는 순수하게 유지
- CSS Variables 우선 사용


