import { Outlet, Link } from 'react-router-dom';
import styled from 'styled-components';

const Layout = () => {
  return (
    <LayoutContainer>
      <Header>
        <HeaderContent>
          <Logo to="/">
            <h1>Landnomics</h1>
          </Logo>
          <Nav>
            <NavLink to="/">홈</NavLink>
            <NavLink to="/grid">그리드 예제</NavLink>
          </Nav>
        </HeaderContent>
      </Header>
      <Main>
        <Outlet />
      </Main>
      <Footer>
        <FooterContent>
          <p>&copy; 2025 Landnomics. All rights reserved.</p>
        </FooterContent>
      </Footer>
    </LayoutContainer>
  );
};

const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled.header`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const HeaderContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  h1 {
    font-size: 24px;
    font-weight: 700;
    color: #2563eb;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 32px;
`;

const NavLink = styled(Link)`
  font-size: 16px;
  font-weight: 500;
  color: #1f2937;
  transition: color 0.2s;

  &:hover {
    color: #2563eb;
  }
`;

const Main = styled.main`
  
  // padding-top: var(--spacing-3xl);
  padding-bottom: var(--spacing-3xl);
`;

const Footer = styled.footer`
  background-color: #f9fafb;
  border-top: 1px solid #e5e7eb;
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px;
  text-align: center;
  color: #6b7280;
  font-size: 14px;
`;

export default Layout;

