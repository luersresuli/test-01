import React from 'react'
import Card from 'react-bootstrap/Card'

const ChildCard = ({pedagogu, lenda, kreditet}) => {
    const infos = [{
        pedagogu:"Filani",
        lenda:"Ang",
        kreditet:"9"
    }]
  return (
    <Card>
      <Card.Body>
        <Card.Title>{pedagogu}</Card.Title>
        <Card.Text>{lenda}</Card.Text>
        <Card.Text>{kreditet}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default ChildCard
