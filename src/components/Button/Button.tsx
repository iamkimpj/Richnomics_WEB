import styled from 'styled-components';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
}

const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  isLoading = false,
  disabled,
  children,
  ...props
}: ButtonProps) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? '로딩 중...' : children}
    </StyledButton>
  );
};

const StyledButton = styled.button<{
  $variant: ButtonProps['variant'];
  $size: ButtonProps['size'];
  $fullWidth: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  user-select: none;
  transition: all var(--transition-base) var(--easing-in-out);
  white-space: nowrap;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};

  /* Size Variants */
  ${({ $size }) => {
    switch ($size) {
      case 'sm':
        return `
          padding: var(--spacing-xs) var(--spacing-md);
          font-size: var(--font-size-sm);
        `;
      case 'lg':
        return `
          padding: var(--spacing-md) var(--spacing-xl);
          font-size: var(--font-size-lg);
        `;
      case 'md':
      default:
        return `
          padding: var(--spacing-sm) var(--spacing-lg);
          font-size: var(--font-size-base);
        `;
    }
  }}

  /* Style Variants */
  ${({ $variant }) => {
    switch ($variant) {
      case 'secondary':
        return `
          background-color: var(--color-background-secondary);
          color: var(--color-text-primary);
          border: var(--border-width-thin) solid var(--color-border);
          
          &:hover:not(:disabled) {
            background-color: var(--color-background-tertiary);
            border-color: var(--color-border-dark);
          }
        `;
      case 'outline':
        return `
          background-color: transparent;
          color: var(--color-primary);
          border: var(--border-width-thin) solid var(--color-primary);
          
          &:hover:not(:disabled) {
            background-color: var(--color-primary);
            color: var(--color-text-white);
          }
        `;
      case 'ghost':
        return `
          background-color: transparent;
          color: var(--color-primary);
          border: none;
          
          &:hover:not(:disabled) {
            background-color: var(--color-background-secondary);
          }
        `;
      case 'primary':
      default:
        return `
          background-color: var(--color-primary);
          color: var(--color-text-white);
          border: none;
          
          &:hover:not(:disabled) {
            background-color: var(--color-primary-dark);
          }
        `;
    }
  }}

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: var(--opacity-50);
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

export default Button;

