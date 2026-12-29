import { Container, Row, Col } from 'react-bootstrap';

function SectionTemplate({ left, children }) {
  return (
    <Container>
      <Row>
        <Col lg={4}>{left}</Col>
        <Col lg={8}>{children}</Col>
      </Row>
    </Container>
  );
}

export default SectionTemplate;
