import styled from 'styled-components';

interface ColProps {
  children: React.ReactNode;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xxl?: number;
  offset?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xxl?: number;
  };
  gutter?: number;
}

const Col = ({
  children,
  xs = 12,
  sm,
  md,
  lg,
  xl,
  xxl,
  offset,
  gutter = 24,
}: ColProps) => {
  return (
    <StyledCol
      $xs={xs}
      $sm={sm}
      $md={md}
      $lg={lg}
      $xl={xl}
      $xxl={xxl}
      $offset={offset}
      $gutter={gutter}
    >
      {children}
    </StyledCol>
  );
};

const StyledCol = styled.div<{
  $xs: number;
  $sm?: number;
  $md?: number;
  $lg?: number;
  $xl?: number;
  $xxl?: number;
  $offset?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
    xxl?: number;
  };
  $gutter: number;
}>`
  position: relative;
  width: 100%;
  padding-right: ${({ $gutter }) => `${$gutter / 2}px`};
  padding-left: ${({ $gutter }) => `${$gutter / 2}px`};

  /* XS - Mobile (default) */
  flex: 0 0 ${({ $xs }) => ($xs / 12) * 100}%;
  max-width: ${({ $xs }) => ($xs / 12) * 100}%;
  ${({ $offset }) =>
    $offset?.xs &&
    `margin-left: ${($offset.xs / 12) * 100}%;`}

  /* SM - Mobile Landscape */
  @media (min-width: 576px) {
    ${({ $sm }) =>
      $sm &&
      `
      flex: 0 0 ${($sm / 12) * 100}%;
      max-width: ${($sm / 12) * 100}%;
    `}
    ${({ $offset }) =>
      $offset?.sm &&
      `margin-left: ${($offset.sm / 12) * 100}%;`}
  }

  /* MD - Tablet */
  @media (min-width: 768px) {
    ${({ $md }) =>
      $md &&
      `
      flex: 0 0 ${($md / 12) * 100}%;
      max-width: ${($md / 12) * 100}%;
    `}
    ${({ $offset }) =>
      $offset?.md &&
      `margin-left: ${($offset.md / 12) * 100}%;`}
  }

  /* LG - Desktop */
  @media (min-width: 1024px) {
    ${({ $lg }) =>
      $lg &&
      `
      flex: 0 0 ${($lg / 12) * 100}%;
      max-width: ${($lg / 12) * 100}%;
    `}
    ${({ $offset }) =>
      $offset?.lg &&
      `margin-left: ${($offset.lg / 12) * 100}%;`}
  }

  /* XL - Large Desktop */
  @media (min-width: 1280px) {
    ${({ $xl }) =>
      $xl &&
      `
      flex: 0 0 ${($xl / 12) * 100}%;
      max-width: ${($xl / 12) * 100}%;
    `}
    ${({ $offset }) =>
      $offset?.xl &&
      `margin-left: ${($offset.xl / 12) * 100}%;`}
  }

  /* XXL - Extra Large Desktop */
  @media (min-width: 1536px) {
    ${({ $xxl }) =>
      $xxl &&
      `
      flex: 0 0 ${($xxl / 12) * 100}%;
      max-width: ${($xxl / 12) * 100}%;
    `}
    ${({ $offset }) =>
      $offset?.xxl &&
      `margin-left: ${($offset.xxl / 12) * 100}%;`}
  }
`;

export default Col;

