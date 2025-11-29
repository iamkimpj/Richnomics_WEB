import styled from 'styled-components';

interface StackProps {
    fullWidth?: boolean;
  children: React.ReactNode;
}

const Stack = ({ fullWidth = false, children }: StackProps) => {
  return (
    <StackContainer $fullWidth={fullWidth}>
      {children}
    </StackContainer>
  );
};

const StackContainer = styled.div<{ $fullWidth: boolean }>`
 
  flex: 1;
  max-width: ${({ $fullWidth }) => $fullWidth ? '100%' : '1280px'};
  width: 100%;
  margin: 0 auto;
  padding:  ${({ $fullWidth }) => $fullWidth ? '0' : `0 var(--spacing-2xl)`};
`;

export default Stack;