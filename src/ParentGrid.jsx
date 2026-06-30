import React from 'react'
import ChildGrid from './ChildGrid'
import { Container, Row, Col } from 'react-bootstrap'
import foto from './images/img.svg'

const ParentGrid = () => {
    const infos=[
    {
        imazhi: foto,
        titulli: "Sales",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
        {
        imazhi: foto,
        titulli: "Teamforce",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
        {
        imazhi: foto,
        titulli: "Marketing",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
        {
        imazhi: foto,
        titulli: "Sales",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
        {
        imazhi: foto,
        titulli: "Sales",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
        {
        imazhi: foto,
        titulli: "Sales",
        pershkrimi: "lorem pajfpjajgfpoajfpoasjfoasjf"
    },
    ]
  return (
    <Container fluid>
        <Row>
    {
        infos.map((info,index)=>{
            return(
            <Col key={index} md={6} lg={4} >
                <ChildGrid {...info}/>
            </Col>
            )

        })
    }
        </Row>
      
    </Container>
  )
}

export default ParentGrid
