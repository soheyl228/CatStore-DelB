import React from 'react'
import { Row, Col, Button, Image } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function CatCard({ cat }) {
  const placeholder = 'https://via.placeholder.com/80?text=No+img'
  let src = placeholder

  if (cat.image?.url) {
    src = cat.image.url
  } else if (cat.reference_image_id) {
    src = `https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg`
  }

  return (
    <Row className="align-items-center mb-2">
      <Col xs={3} md={1}>
        <Image src={src} rounded className="cat-image" onError={(e)=>{e.currentTarget.src=placeholder}} />
      </Col>
      <Col xs={6} md={9}>
        <div><strong>{cat.name}</strong></div>
        <div>{cat.origin}</div>
      </Col>
      <Col xs={3} md={2} className="text-end">
        <Link to={`/cats/${cat.id}`}>
          <Button variant="primary" size="sm">Detaljer</Button>
        </Link>
      </Col>
    </Row>
  )
}
