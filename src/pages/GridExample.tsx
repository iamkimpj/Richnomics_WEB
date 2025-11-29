import styled from 'styled-components';
import { Container, Row, Col } from '@/components/Grid';

const GridExample = () => {
  return (
    <ExampleContainer>
      <Title>12 그리드 시스템 예제</Title>

      {/* 기본 12 컬럼 */}
      <Section>
        <SectionTitle>1. 기본 12 컬럼</SectionTitle>
        <Container>
          <Row>
            {Array.from({ length: 12 }).map((_, i) => (
              <Col key={i} xs={1}>
                <Box>1</Box>
              </Col>
            ))}
          </Row>
        </Container>
      </Section>

      {/* 동일한 너비 컬럼 */}
      <Section>
        <SectionTitle>2. 동일한 너비 (3개 컬럼)</SectionTitle>
        <Container>
          <Row>
            <Col xs={4}>
              <Box>Col 4</Box>
            </Col>
            <Col xs={4}>
              <Box>Col 4</Box>
            </Col>
            <Col xs={4}>
              <Box>Col 4</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* 반응형 컬럼 */}
      <Section>
        <SectionTitle>3. 반응형 컬럼</SectionTitle>
        <Description>
          모바일: 전체 너비 | 태블릿: 6칸 | 데스크탑: 4칸
        </Description>
        <Container>
          <Row>
            <Col xs={12} md={6} lg={4}>
              <Box>반응형 1</Box>
            </Col>
            <Col xs={12} md={6} lg={4}>
              <Box>반응형 2</Box>
            </Col>
            <Col xs={12} md={6} lg={4}>
              <Box>반응형 3</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* 혼합 크기 */}
      <Section>
        <SectionTitle>4. 혼합 크기</SectionTitle>
        <Container>
          <Row>
            <Col xs={12} md={8}>
              <Box tall>메인 컨텐츠 (8칸)</Box>
            </Col>
            <Col xs={12} md={4}>
              <Box tall>사이드바 (4칸)</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* Offset */}
      <Section>
        <SectionTitle>5. Offset (여백)</SectionTitle>
        <Container>
          <Row>
            <Col xs={4} offset={{ xs: 4 }}>
              <Box>중앙 정렬 (4칸)</Box>
            </Col>
          </Row>
          <Row>
            <Col xs={3} offset={{ xs: 3 }}>
              <Box>3칸</Box>
            </Col>
            <Col xs={3}>
              <Box>3칸</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* 정렬 */}
      <Section>
        <SectionTitle>6. 정렬 옵션</SectionTitle>
        <Container>
          <Row justify="center">
            <Col xs={3}>
              <Box>중앙</Box>
            </Col>
            <Col xs={3}>
              <Box>중앙</Box>
            </Col>
          </Row>
          <Row justify="between">
            <Col xs={3}>
              <Box>양 끝</Box>
            </Col>
            <Col xs={3}>
              <Box>양 끝</Box>
            </Col>
          </Row>
          <Row justify="around">
            <Col xs={3}>
              <Box>균등 분산</Box>
            </Col>
            <Col xs={3}>
              <Box>균등 분산</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* Fluid Container */}
      <Section>
        <SectionTitle>7. Fluid Container (전체 너비)</SectionTitle>
        <Container fluid>
          <Row>
            <Col xs={12}>
              <Box>전체 너비 컨테이너</Box>
            </Col>
          </Row>
        </Container>
      </Section>

      {/* 복잡한 레이아웃 */}
      <Section>
        <SectionTitle>8. 복잡한 레이아웃 예제</SectionTitle>
        <Container>
          <Row>
            <Col xs={12}>
              <Box>헤더 (12칸)</Box>
            </Col>
          </Row>
          <Row>
            <Col xs={12} md={3}>
              <Box tall>사이드바 (3칸)</Box>
            </Col>
            <Col xs={12} md={6}>
              <Box tall>메인 컨텐츠 (6칸)</Box>
            </Col>
            <Col xs={12} md={3}>
              <Box tall>위젯 (3칸)</Box>
            </Col>
          </Row>
          <Row>
            <Col xs={12}>
              <Box>푸터 (12칸)</Box>
            </Col>
          </Row>
        </Container>
      </Section>
    </ExampleContainer>
  );
};

const ExampleContainer = styled.div`
  padding: 40px 0;
`;

const Title = styled.h1`
  font-size: 36px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 48px;
  color: #1f2937;
`;

const Section = styled.section`
  margin-bottom: 48px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #374151;
`;

const Description = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 16px;
`;

const Box = styled.div<{ tall?: boolean }>`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: ${({ tall }) => (tall ? '40px' : '20px')};
  text-align: center;
  border-radius: 8px;
  font-weight: 500;
  margin-bottom: 16px;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export default GridExample;

