import React from 'react'
import Card from 'react-bootstrap/Card';


const ChildGrid = (props) => {
    const {imazhi, titulli, pershkrimi}=props
  return (
        <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={imazhi}/>
      <Card.Body>
        <Card.Title>{titulli}</Card.Title>
        <Card.Text>{pershkrimi}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default ChildGrid
