import styled from 'styled-components';

interface ContainerProps {
  fluid?: boolean;
  children: React.ReactNode;
}

const Container = ({ fluid = false, children }: ContainerProps) => {
  return <StyledContainer $fluid={fluid}>{children}</StyledContainer>;
};

const StyledContainer = styled.div<{ $fluid: boolean }>`
  width: 100%;
  padding-right: 12px;
  padding-left: 12px;
  margin-right: auto;
  margin-left: auto;

  ${({ $fluid }) =>
    !$fluid &&
    `
    @media (min-width: 576px) {
      max-width: 540px;
    }

    @media (min-width: 768px) {
      max-width: 720px;
    }

    @media (min-width: 1024px) {
      max-width: 960px;
    }

    @media (min-width: 1280px) {
      max-width: 1140px;
    }

    @media (min-width: 1536px) {
      max-width: 1320px;
    }
  `}
`;

export default Container;

