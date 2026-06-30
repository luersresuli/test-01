import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const GridNew = () => {
  return (
    <div>
       <Container>
      <Row>
        <Col>1 of 4</Col>
      </Row>
            <Row>
        <Col>2 of 4</Col>
      </Row>
            <Row>
        <Col>3 of 4</Col>
      </Row>
            <Row>
        <Col>4 of 4</Col>
      </Row>
    </Container>
    </div>
  )
}

export default GridNew
