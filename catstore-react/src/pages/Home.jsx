import React from 'react'
import { Card } from 'react-bootstrap'

export default function Home() {
  return (
    <Card>
      <Card.Body>
        <Card.Title>Välkommen till CatStore</Card.Title>
        <Card.Text>
          En enkel React-app som listar katt-raser från TheCatAPI. Använd menyn för att
          se katter, kontaktinformation och din kundvagn.
        </Card.Text>
      </Card.Body>
    </Card>
  )
}
