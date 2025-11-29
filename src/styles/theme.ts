// ============================================
// Theme - Styled Components 테마 시스템
// SCSS 변수와 동일한 값들을 JavaScript 객체로 정의
// ============================================

export const theme = {
  // Colors
  colors: {
    // Primary Colors
    primary: '#2563eb',
    primaryDark: '#1d4ed8',
    primaryLight: '#3b82f6',
    primaryLighter: '#60a5fa',

    // Secondary Colors
    secondary: '#10b981',
    secondaryDark: '#059669',
    secondaryLight: '#34d399',
    secondaryLighter: '#6ee7b7',

    // Gradient Colors
    gradientPurpleStart: '#667eea',
    gradientPurpleEnd: '#764ba2',
    gradientBlueStart: '#4facfe',
    gradientBlueEnd: '#00f2fe',

    // Text Colors
    textPrimary: '#1f2937',
    textSecondary: '#6b7280',
    textTertiary: '#9ca3af',
    textDisabled: '#d1d5db',
    textWhite: '#ffffff',
    textBlack: '#000000',

    // Background Colors
    background: '#ffffff',
    backgroundSecondary: '#f9fafb',
    backgroundTertiary: '#f3f4f6',
    backgroundDark: '#1f2937',
    backgroundDarker: '#111827',

    // Border Colors
    border: '#e5e7eb',
    borderLight: '#f3f4f6',
    borderDark: '#d1d5db',

    // Status Colors
    success: '#10b981',
    successLight: '#d1fae5',
    successDark: '#059669',
    warning: '#f59e0b',
    warningLight: '#fef3c7',
    warningDark: '#d97706',
    error: '#ef4444',
    errorLight: '#fee2e2',
    errorDark: '#dc2626',
    info: '#3b82f6',
    infoLight: '#dbeafe',
    infoDark: '#2563eb',

    // Overlay Colors
    overlayLight: 'rgba(0, 0, 0, 0.1)',
    overlayMedium: 'rgba(0, 0, 0, 0.3)',
    overlayDark: 'rgba(0, 0, 0, 0.5)',
    overlayDarker: 'rgba(0, 0, 0, 0.7)',
  },

  // Typography
  fonts: {
    base: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    monospace: "'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'Courier New', monospace",
    heading: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
  },

  fontSizes: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
    '6xl': '60px',
  },

  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  lineHeights: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  letterSpacings: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Spacing
  spacing: {
    0: '0',
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
    '4xl': '96px',
    '5xl': '128px',
  },

  // Border Radius
  radii: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '9999px',
  },

  // Border Width
  borderWidths: {
    thin: '1px',
    medium: '2px',
    thick: '4px',
  },

  // Shadows
  shadows: {
    none: 'none',
    xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
    sm: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.15), 0 10px 10px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)',
    hover: '0 10px 25px rgba(0, 0, 0, 0.1)',
  },

  // Transitions
  transitions: {
    faster: '0.1s',
    fast: '0.15s',
    base: '0.2s',
    slow: '0.3s',
    slower: '0.5s',
  },

  // Easing
  easings: {
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    out: 'cubic-bezier(0.0, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    linear: 'linear',
  },

  // Breakpoints
  breakpoints: {
    xs: '0',
    sm: '576px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    xxl: '1536px',
  },

  // Container Max Widths
  containerMaxWidths: {
    sm: '540px',
    md: '720px',
    lg: '960px',
    xl: '1140px',
    xxl: '1320px',
  },

  // Z-Index
  zIndices: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    offcanvas: 1060,
    popover: 1070,
    tooltip: 1080,
  },

  // Opacity
  opacities: {
    0: 0,
    10: 0.1,
    20: 0.2,
    30: 0.3,
    40: 0.4,
    50: 0.5,
    60: 0.6,
    70: 0.7,
    80: 0.8,
    90: 0.9,
    100: 1,
  },

  // Icon Sizes
  iconSizes: {
    xs: '16px',
    sm: '20px',
    md: '24px',
    lg: '32px',
    xl: '48px',
    '2xl': '64px',
  },

  // Grid
  grid: {
    columns: 12,
    gutter: '24px',
    gutterSm: '16px',
    gutterLg: '32px',
  },
} as const;

// Theme Type
export type Theme = typeof theme;

// Gradient Helpers
export const gradients = {
  purple: `linear-gradient(135deg, ${theme.colors.gradientPurpleStart} 0%, ${theme.colors.gradientPurpleEnd} 100%)`,
  blue: `linear-gradient(135deg, ${theme.colors.gradientBlueStart} 0%, ${theme.colors.gradientBlueEnd} 100%)`,
  primary: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.primaryDark} 100%)`,
};

// Media Query Helpers
export const media = {
  xs: `@media (max-width: 575px)`,
  sm: `@media (min-width: ${theme.breakpoints.sm})`,
  md: `@media (min-width: ${theme.breakpoints.md})`,
  lg: `@media (min-width: ${theme.breakpoints.lg})`,
  xl: `@media (min-width: ${theme.breakpoints.xl})`,
  xxl: `@media (min-width: ${theme.breakpoints.xxl})`,
  downSm: `@media (max-width: 575px)`,
  downMd: `@media (max-width: 767px)`,
  downLg: `@media (max-width: 1023px)`,
  downXl: `@media (max-width: 1279px)`,
};

