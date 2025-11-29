import styled from 'styled-components';

interface RowProps {
  gutter?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  children: React.ReactNode;
}

const Row = ({ 
  gutter = 24, 
  align = 'stretch', 
  justify = 'start', 
  children 
}: RowProps) => {
  return (
    <StyledRow $gutter={gutter} $align={align} $justify={justify}>
      {children}
    </StyledRow>
  );
};

const StyledRow = styled.div<{
  $gutter: number;
  $align: string;
  $justify: string;
}>`
  display: flex;
  flex-wrap: wrap;
  margin-right: ${({ $gutter }) => `${$gutter / -2}px`};
  margin-left: ${({ $gutter }) => `${$gutter / -2}px`};
  
  align-items: ${({ $align }) => {
    switch ($align) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'stretch':
        return 'stretch';
      default:
        return 'stretch';
    }
  }};
  
  justify-content: ${({ $justify }) => {
    switch ($justify) {
      case 'start':
        return 'flex-start';
      case 'center':
        return 'center';
      case 'end':
        return 'flex-end';
      case 'between':
        return 'space-between';
      case 'around':
        return 'space-around';
      case 'evenly':
        return 'space-evenly';
      default:
        return 'flex-start';
    }
  }};
`;

export default Row;

