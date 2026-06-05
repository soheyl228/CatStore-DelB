import React, { useEffect, useState } from 'react'
import { Form, Button, Spinner, Row, Col } from 'react-bootstrap'
import CatCard from '../components/CatCard'

const API = 'https://api.thecatapi.com/v1/breeds?limit=30'

export default function Cats() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 10

  useEffect(() => {
    setLoading(true)
    fetch(API)
      .then(r => r.json())
      .then(data => setCats(data))
      .catch(() => setCats([]))
      .finally(() => setLoading(false))
  }, [])

  const filtered = cats.filter(c => c.name.toLowerCase().includes(query.toLowerCase()))
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const start = (page - 1) * perPage
  const pageItems = filtered.slice(start, start + perPage)

  // Reset to page 1 when searching
  useEffect(() => { setPage(1) }, [query])

  // Clamp page if it becomes larger than available pages
  useEffect(() => { if (page > totalPages) setPage(totalPages) }, [totalPages])

  return (
    <div>
      <Row className="mb-3">
        <Col md={8}>
          <Form.Control placeholder="Sök efter namn" value={query} onChange={e => setQuery(e.target.value)} />
        </Col>
        <Col md={4} className="text-end">
          <Button variant="secondary" onClick={() => { setQuery(''); setPage(1) }}>Rensa</Button>
        </Col>
      </Row>

      {loading ? <Spinner animation="border" /> : (
        <div>
          {pageItems.map(cat => <CatCard key={cat.id} cat={cat} />)}

          <div className="d-flex justify-content-between align-items-center mt-3">
            <div>
              <Button disabled={page<=1} onClick={() => setPage(p => p-1)}>Föregående</Button>
            </div>
            <div> sida {page} / {totalPages} </div>
            <div>
              <Button disabled={page>=totalPages} onClick={() => setPage(p => p+1)}>Nästa</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
