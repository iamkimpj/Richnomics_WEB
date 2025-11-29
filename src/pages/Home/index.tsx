import styled from 'styled-components';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { useStore } from '@/store/useStore';
import env from '@/config/env';
import { Container, Row, Col, Stack } from '@/components/Grid';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';

dayjs.locale('ko');

const Home = () => {
  const { count, increment, decrement } = useStore();
  const currentDate = dayjs().format('YYYY년 MM월 DD일 dddd');

  return (
    <HomeContainer>
      {/* Hero Section */}
      <Stack fullWidth>

      
      <Hero>
        <Container>
          <Title>Landnomics에 오신 것을 환영합니다</Title>
          <Subtitle>부동산과 경제를 한눈에</Subtitle>
          <DateText>{currentDate}</DateText>
        </Container>
      </Hero>
      </Stack>
      <Stack>
        <Container>
        {/* Zustand Example Section */}
        <Section>
          <SectionTitle>Zustand 상태 관리 예제</SectionTitle>
          <Row>
            <Col xs={12} md={8} offset={{ md: 2 }}>
              <Card>
                <CountDisplay>카운트: {count}</CountDisplay>
                <ButtonGroup>
                  <Button onClick={increment}>증가</Button>
                  <Button variant="secondary" onClick={decrement}>
                    감소
                  </Button>
                </ButtonGroup>
              </Card>
            </Col>
          </Row>
        </Section>

        {/* Environment Variables Section */}
        <Section>
          <SectionTitle>환경 변수 설정</SectionTitle>
          <Row>
            <Col xs={12} lg={10} offset={{ lg: 1 }}>
              <Card>
                <EnvItem>
                  <EnvLabel>앱 이름:</EnvLabel>
                  <EnvValue>{env.appTitle}</EnvValue>
                </EnvItem>
                <EnvItem>
                  <EnvLabel>버전:</EnvLabel>
                  <EnvValue>{env.appVersion}</EnvValue>
                </EnvItem>
                <EnvItem>
                  <EnvLabel>API URL:</EnvLabel>
                  <EnvValue>{env.apiUrl}</EnvValue>
                </EnvItem>
                <EnvItem>
                  <EnvLabel>환경:</EnvLabel>
                  <EnvValue>{env.isDevelopment ? '개발' : '프로덕션'}</EnvValue>
                </EnvItem>
              </Card>
            </Col>
          </Row>
        </Section>

        {/* Features Section */}
        <Section>
          <SectionTitle>주요 기능</SectionTitle>
          <Row>
            <Col xs={12} md={6} lg={4}>
              <Card hoverable>
                <FeatureContent>
                  <FeatureIcon>🏠</FeatureIcon>
                  <FeatureTitle>부동산 정보</FeatureTitle>
                  <FeatureDescription>
                    최신 부동산 시장 동향과 분석 정보를 제공합니다.
                  </FeatureDescription>
                </FeatureContent>
              </Card>
            </Col>
            <Col xs={12} md={6} lg={4}>
              <Card hoverable>
                <FeatureContent>
                  <FeatureIcon>📊</FeatureIcon>
                  <FeatureTitle>경제 지표</FeatureTitle>
                  <FeatureDescription>
                    주요 경제 지표와 트렌드를 실시간으로 확인하세요.
                  </FeatureDescription>
                </FeatureContent>
              </Card>
            </Col>
            <Col xs={12} md={6} lg={4}>
              <Card hoverable>
                <FeatureContent>
                  <FeatureIcon>💡</FeatureIcon>
                  <FeatureTitle>전문가 분석</FeatureTitle>
                  <FeatureDescription>
                    전문가들의 심층 분석과 인사이트를 만나보세요.
                  </FeatureDescription>
                </FeatureContent>
              </Card>
            </Col>
          </Row>
        </Section>

        {/* Grid System Demo Section */}
        <Section>
          <SectionTitle>디자인 시스템 데모</SectionTitle>
          <Row gutter={16}>
            <Col xs={12} md={4}>
              <Card variant="outline" padding="lg" hoverable>
                <DemoTitle>Pretendard 폰트</DemoTitle>
                <DemoText>
                  9가지 굵기를 지원하는 현대적인 한글 폰트가 적용되었습니다.
                </DemoText>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card variant="outline" padding="lg" hoverable>
                <DemoTitle>12 그리드 시스템</DemoTitle>
                <DemoText>
                  반응형 그리드 시스템으로 모든 화면에 최적화되어 있습니다.
                </DemoText>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card variant="outline" padding="lg" hoverable>
                <DemoTitle>CSS Variables</DemoTitle>
                <DemoText>
                  색상, 크기, 간격 등이 체계적으로 관리되고 있습니다.
                </DemoText>
              </Card>
            </Col>
          </Row>
        </Section>
        </Container>
      </Stack>
    </HomeContainer>
  );
};

// ============================================
// Styled Components
// ============================================

const HomeContainer = styled.div`
  width: 100%;
`;

const Hero = styled.section`
  text-align: center;
  padding: var(--spacing-3xl) 0;
  background: linear-gradient(135deg, var(--color-gradient-purple-start) 0%, var(--color-gradient-purple-end) 100%);
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
  color: var(--color-text-white);
  margin-bottom: var(--spacing-2xl);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: var(--spacing-2xl) 0;
  }
`;

const Title = styled.h1`
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  color: var(--color-text-white);
  margin-bottom: var(--spacing-md);

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    font-size: var(--font-size-4xl);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: var(--font-size-3xl);
  }
`;

const Subtitle = styled.p`
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-normal);
  margin-bottom: var(--spacing-md);
  opacity: var(--opacity-90);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: var(--font-size-lg);
  }
`;

const DateText = styled.p`
  font-size: var(--font-size-base);
  opacity: var(--opacity-80);
  font-weight: var(--font-weight-light);
`;

const Section = styled.section`
  margin-bottom: var(--spacing-2xl);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    margin-bottom: var(--spacing-xl);
  }
`;

const SectionTitle = styled.h2`
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-lg);

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    font-size: var(--font-size-2xl);
  }
`;

const FeatureContent = styled.div`
  text-align: center;
  height: 100%;
`;

const CountDisplay = styled.div`
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
  margin-top: var(--spacing-lg);
`;

const FeatureIcon = styled.div`
  font-size: var(--icon-size-2xl);
  margin-bottom: var(--spacing-md);
`;

const FeatureTitle = styled.h3`
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
  margin-bottom: var(--spacing-sm);
`;

const FeatureDescription = styled.p`
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-normal);
  color: var(--color-text-secondary);
`;

const EnvItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-sm) 0;
  border-bottom: var(--border-width-thin) solid var(--color-border-light);

  &:last-child {
    border-bottom: none;
  }
`;

const EnvLabel = styled.span`
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
`;

const EnvValue = styled.span`
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  font-family: var(--font-monospace);
  background: var(--color-background-tertiary);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
`;

const DemoTitle = styled.h4`
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--line-height-normal);
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
`;

const DemoText = styled.p`
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-normal);
  line-height: var(--line-height-relaxed);
  color: var(--color-text-secondary);
`;

export default Home;

