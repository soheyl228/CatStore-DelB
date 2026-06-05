import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Card, Button, Spinner } from 'react-bootstrap'
import { useCart } from '../context/CartContext'

export default function CatDetail() {
  const { id } = useParams()
  const [cat, setCat] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()

  useEffect(() => {
    setLoading(true)
    fetch('https://api.thecatapi.com/v1/breeds?limit=100')
      .then(r => r.json())
      .then(data => setCat(data.find(b => b.id === id)))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner animation="border" />
  if (!cat) return <div>Katt hittades inte</div>

  const imgUrl = cat.image?.url || (cat.reference_image_id ? `https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg` : null)

  return (
    <Card>
      <Card.Body>
        <Card.Title>{cat.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{cat.origin}</Card.Subtitle>
        {imgUrl && <img src={imgUrl} alt="cat" style={{maxWidth: '300px'}} />}
        <p className="mt-3">{cat.description}</p>
        <Button onClick={() => addItem({ id: cat.id, name: cat.name })}>Lägg till i kundvagn</Button>
      </Card.Body>
    </Card>
  )
}
