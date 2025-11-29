// ============================================
// CSS Variables - Theme을 CSS Custom Properties로 변환
// ============================================

import { css } from 'styled-components';

export const cssVariables = css`
  :root {
    /* ============================================
       Colors - 색상
       ============================================ */
    
    /* Primary Colors */
    --color-primary: ${({ theme }) => theme.colors.primary};
    --color-primary-dark: ${({ theme }) => theme.colors.primaryDark};
    --color-primary-light: ${({ theme }) => theme.colors.primaryLight};
    --color-primary-lighter: ${({ theme }) => theme.colors.primaryLighter};
    
    /* Secondary Colors */
    --color-secondary: ${({ theme }) => theme.colors.secondary};
    --color-secondary-dark: ${({ theme }) => theme.colors.secondaryDark};
    --color-secondary-light: ${({ theme }) => theme.colors.secondaryLight};
    --color-secondary-lighter: ${({ theme }) => theme.colors.secondaryLighter};
    
    /* Gradient Colors */
    --color-gradient-purple-start: ${({ theme }) => theme.colors.gradientPurpleStart};
    --color-gradient-purple-end: ${({ theme }) => theme.colors.gradientPurpleEnd};
    --color-gradient-blue-start: ${({ theme }) => theme.colors.gradientBlueStart};
    --color-gradient-blue-end: ${({ theme }) => theme.colors.gradientBlueEnd};
    
    /* Text Colors */
    --color-text-primary: ${({ theme }) => theme.colors.textPrimary};
    --color-text-secondary: ${({ theme }) => theme.colors.textSecondary};
    --color-text-tertiary: ${({ theme }) => theme.colors.textTertiary};
    --color-text-disabled: ${({ theme }) => theme.colors.textDisabled};
    --color-text-white: ${({ theme }) => theme.colors.textWhite};
    --color-text-black: ${({ theme }) => theme.colors.textBlack};
    
    /* Background Colors */
    --color-background: ${({ theme }) => theme.colors.background};
    --color-background-secondary: ${({ theme }) => theme.colors.backgroundSecondary};
    --color-background-tertiary: ${({ theme }) => theme.colors.backgroundTertiary};
    --color-background-dark: ${({ theme }) => theme.colors.backgroundDark};
    --color-background-darker: ${({ theme }) => theme.colors.backgroundDarker};
    
    /* Border Colors */
    --color-border: ${({ theme }) => theme.colors.border};
    --color-border-light: ${({ theme }) => theme.colors.borderLight};
    --color-border-dark: ${({ theme }) => theme.colors.borderDark};
    
    /* Status Colors */
    --color-success: ${({ theme }) => theme.colors.success};
    --color-success-light: ${({ theme }) => theme.colors.successLight};
    --color-success-dark: ${({ theme }) => theme.colors.successDark};
    --color-warning: ${({ theme }) => theme.colors.warning};
    --color-warning-light: ${({ theme }) => theme.colors.warningLight};
    --color-warning-dark: ${({ theme }) => theme.colors.warningDark};
    --color-error: ${({ theme }) => theme.colors.error};
    --color-error-light: ${({ theme }) => theme.colors.errorLight};
    --color-error-dark: ${({ theme }) => theme.colors.errorDark};
    --color-info: ${({ theme }) => theme.colors.info};
    --color-info-light: ${({ theme }) => theme.colors.infoLight};
    --color-info-dark: ${({ theme }) => theme.colors.infoDark};
    
    /* Overlay Colors */
    --color-overlay-light: ${({ theme }) => theme.colors.overlayLight};
    --color-overlay-medium: ${({ theme }) => theme.colors.overlayMedium};
    --color-overlay-dark: ${({ theme }) => theme.colors.overlayDark};
    --color-overlay-darker: ${({ theme }) => theme.colors.overlayDarker};

    /* ============================================
       Typography - 타이포그래피
       ============================================ */
    
    /* Fonts */
    --font-base: ${({ theme }) => theme.fonts.base};
    --font-monospace: ${({ theme }) => theme.fonts.monospace};
    --font-heading: ${({ theme }) => theme.fonts.heading};

    /* Font Sizes */
    --font-size-xs: ${({ theme }) => theme.fontSizes.xs};
    --font-size-sm: ${({ theme }) => theme.fontSizes.sm};
    --font-size-base: ${({ theme }) => theme.fontSizes.base};
    --font-size-lg: ${({ theme }) => theme.fontSizes.lg};
    --font-size-xl: ${({ theme }) => theme.fontSizes.xl};
    --font-size-2xl: ${({ theme }) => theme.fontSizes['2xl']};
    --font-size-3xl: ${({ theme }) => theme.fontSizes['3xl']};
    --font-size-4xl: ${({ theme }) => theme.fontSizes['4xl']};
    --font-size-5xl: ${({ theme }) => theme.fontSizes['5xl']};
    --font-size-6xl: ${({ theme }) => theme.fontSizes['6xl']};

    /* Font Weights */
    --font-weight-light: ${({ theme }) => theme.fontWeights.light};
    --font-weight-normal: ${({ theme }) => theme.fontWeights.normal};
    --font-weight-medium: ${({ theme }) => theme.fontWeights.medium};
    --font-weight-semibold: ${({ theme }) => theme.fontWeights.semibold};
    --font-weight-bold: ${({ theme }) => theme.fontWeights.bold};
    --font-weight-extrabold: ${({ theme }) => theme.fontWeights.extrabold};

    /* Line Heights */
    --line-height-none: ${({ theme }) => theme.lineHeights.none};
    --line-height-tight: ${({ theme }) => theme.lineHeights.tight};
    --line-height-snug: ${({ theme }) => theme.lineHeights.snug};
    --line-height-normal: ${({ theme }) => theme.lineHeights.normal};
    --line-height-relaxed: ${({ theme }) => theme.lineHeights.relaxed};
    --line-height-loose: ${({ theme }) => theme.lineHeights.loose};

    /* Letter Spacings */
    --letter-spacing-tighter: ${({ theme }) => theme.letterSpacings.tighter};
    --letter-spacing-tight: ${({ theme }) => theme.letterSpacings.tight};
    --letter-spacing-normal: ${({ theme }) => theme.letterSpacings.normal};
    --letter-spacing-wide: ${({ theme }) => theme.letterSpacings.wide};
    --letter-spacing-wider: ${({ theme }) => theme.letterSpacings.wider};
    --letter-spacing-widest: ${({ theme }) => theme.letterSpacings.widest};

    /* ============================================
       Spacing - 간격
       ============================================ */
    --spacing-0: ${({ theme }) => theme.spacing[0]};
    --spacing-xs: ${({ theme }) => theme.spacing.xs};
    --spacing-sm: ${({ theme }) => theme.spacing.sm};
    --spacing-md: ${({ theme }) => theme.spacing.md};
    --spacing-lg: ${({ theme }) => theme.spacing.lg};
    --spacing-xl: ${({ theme }) => theme.spacing.xl};
    --spacing-2xl: ${({ theme }) => theme.spacing['2xl']};
    --spacing-3xl: ${({ theme }) => theme.spacing['3xl']};
    --spacing-4xl: ${({ theme }) => theme.spacing['4xl']};
    --spacing-5xl: ${({ theme }) => theme.spacing['5xl']};

    /* ============================================
       Radii - 모서리 둥글기
       ============================================ */
    --radius-none: ${({ theme }) => theme.radii.none};
    --radius-sm: ${({ theme }) => theme.radii.sm};
    --radius-md: ${({ theme }) => theme.radii.md};
    --radius-lg: ${({ theme }) => theme.radii.lg};
    --radius-xl: ${({ theme }) => theme.radii.xl};
    --radius-2xl: ${({ theme }) => theme.radii['2xl']};
    --radius-full: ${({ theme }) => theme.radii.full};

    /* ============================================
       Border Widths - 테두리 두께
       ============================================ */
    --border-width-thin: ${({ theme }) => theme.borderWidths.thin};
    --border-width-medium: ${({ theme }) => theme.borderWidths.medium};
    --border-width-thick: ${({ theme }) => theme.borderWidths.thick};

    /* ============================================
       Shadows - 그림자
       ============================================ */
    --shadow-none: ${({ theme }) => theme.shadows.none};
    --shadow-xs: ${({ theme }) => theme.shadows.xs};
    --shadow-sm: ${({ theme }) => theme.shadows.sm};
    --shadow-md: ${({ theme }) => theme.shadows.md};
    --shadow-lg: ${({ theme }) => theme.shadows.lg};
    --shadow-xl: ${({ theme }) => theme.shadows.xl};
    --shadow-2xl: ${({ theme }) => theme.shadows['2xl']};
    --shadow-inner: ${({ theme }) => theme.shadows.inner};
    --shadow-hover: ${({ theme }) => theme.shadows.hover};

    /* ============================================
       Transitions - 트랜지션
       ============================================ */
    --transition-faster: ${({ theme }) => theme.transitions.faster};
    --transition-fast: ${({ theme }) => theme.transitions.fast};
    --transition-base: ${({ theme }) => theme.transitions.base};
    --transition-slow: ${({ theme }) => theme.transitions.slow};
    --transition-slower: ${({ theme }) => theme.transitions.slower};

    /* ============================================
       Easings - 이징 함수
       ============================================ */
    --easing-in-out: ${({ theme }) => theme.easings.inOut};
    --easing-out: ${({ theme }) => theme.easings.out};
    --easing-in: ${({ theme }) => theme.easings.in};
    --easing-linear: ${({ theme }) => theme.easings.linear};

    /* ============================================
       Z-Indices - Z-Index
       ============================================ */
    --z-dropdown: ${({ theme }) => theme.zIndices.dropdown};
    --z-sticky: ${({ theme }) => theme.zIndices.sticky};
    --z-fixed: ${({ theme }) => theme.zIndices.fixed};
    --z-modal-backdrop: ${({ theme }) => theme.zIndices.modalBackdrop};
    --z-modal: ${({ theme }) => theme.zIndices.modal};
    --z-offcanvas: ${({ theme }) => theme.zIndices.offcanvas};
    --z-popover: ${({ theme }) => theme.zIndices.popover};
    --z-tooltip: ${({ theme }) => theme.zIndices.tooltip};

    /* ============================================
       Opacities - 투명도
       ============================================ */
    --opacity-0: ${({ theme }) => theme.opacities[0]};
    --opacity-10: ${({ theme }) => theme.opacities[10]};
    --opacity-20: ${({ theme }) => theme.opacities[20]};
    --opacity-30: ${({ theme }) => theme.opacities[30]};
    --opacity-40: ${({ theme }) => theme.opacities[40]};
    --opacity-50: ${({ theme }) => theme.opacities[50]};
    --opacity-60: ${({ theme }) => theme.opacities[60]};
    --opacity-70: ${({ theme }) => theme.opacities[70]};
    --opacity-80: ${({ theme }) => theme.opacities[80]};
    --opacity-90: ${({ theme }) => theme.opacities[90]};
    --opacity-100: ${({ theme }) => theme.opacities[100]};

    /* ============================================
       Icon Sizes - 아이콘 크기
       ============================================ */
    --icon-size-xs: ${({ theme }) => theme.iconSizes.xs};
    --icon-size-sm: ${({ theme }) => theme.iconSizes.sm};
    --icon-size-md: ${({ theme }) => theme.iconSizes.md};
    --icon-size-lg: ${({ theme }) => theme.iconSizes.lg};
    --icon-size-xl: ${({ theme }) => theme.iconSizes.xl};
    --icon-size-2xl: ${({ theme }) => theme.iconSizes['2xl']};

    /* ============================================
       Grid - 그리드 시스템
       ============================================ */
    --grid-columns: ${({ theme }) => theme.grid.columns};
    --grid-gutter: ${({ theme }) => theme.grid.gutter};
    --grid-gutter-sm: ${({ theme }) => theme.grid.gutterSm};
    --grid-gutter-lg: ${({ theme }) => theme.grid.gutterLg};
  }
`;

