import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import emriImazh from './images/imazh.jpg'
const CarouselNew = () => {
  return (
    <div>
      <Carousel>
      <Carousel.Item>
      <img src={emriImazh} alt=""/>
        <Carousel.Caption>
          <p>First slide label</p>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
      <img src={emriImazh} alt=""/>
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
      <img src={emriImazh} alt=""/>
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
          <p>Hello Carousel New</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  )
}

export default CarouselNew
