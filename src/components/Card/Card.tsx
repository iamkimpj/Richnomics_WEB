import styled from 'styled-components';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'elevated' | 'outline';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  hoverable?: boolean;
  children: React.ReactNode;
}

const Card = ({
  variant = 'default',
  padding = 'xl',
  hoverable = false,
  children,
  ...props
}: CardProps) => {
  return (
    <StyledCard $variant={variant} $padding={padding} $hoverable={hoverable} {...props}>
      {children}
    </StyledCard>
  );
};

const StyledCard = styled.div<{
  $variant: CardProps['variant'];
  $padding: CardProps['padding'];
  $hoverable: boolean;
}>`
  background: var(--color-background);
  border-radius: var(--radius-lg);
  transition: all var(--transition-slow) var(--easing-in-out);

  /* Padding Variants */
  ${({ $padding }) => {
    switch ($padding) {
      case 'none':
        return 'padding: 0;';
      case 'sm':
        return 'padding: var(--spacing-md);';
      case 'md':
        return 'padding: var(--spacing-lg);';
      case 'lg':
        return 'padding: var(--spacing-xl);';
      case 'xl':
      default:
        return 'padding: var(--spacing-xl);';
    }
  }}

  /* Style Variants */
  ${({ $variant }) => {
    switch ($variant) {
      case 'bordered':
        return `
          border: var(--border-width-thin) solid var(--color-border);
        `;
      case 'elevated':
        return `
          border: var(--border-width-thin) solid var(--color-border);
          box-shadow: var(--shadow-md);
        `;
      case 'outline':
        return `
          border: var(--border-width-medium) solid var(--color-border);
          background: transparent;
        `;
      case 'default':
      default:
        return `
          border: var(--border-width-thin) solid var(--color-border);
        `;
    }
  }}

  /* Hoverable Effect */
  ${({ $hoverable }) =>
    $hoverable &&
    `
    cursor: pointer;
    
    &:hover {
      box-shadow: var(--shadow-hover);
      transform: translateY(-4px);
    }
  `}
`;

export default Card;


