import React, { useState } from 'react'
import { Button, ListGroup, Modal } from 'react-bootstrap'
import { useCart } from '../context/CartContext'

function OrderModal({ show, onClose, onConfirm }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')

  function submit() {
    onConfirm({ name, email, address })
  }

  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton><Modal.Title>Skicka order</Modal.Title></Modal.Header>
      <Modal.Body>
        <div className="mb-2">
          <label>Namn</label>
          <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>E-post</label>
          <input className="form-control" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <label>Adress</label>
          <input className="form-control" value={address} onChange={e=>setAddress(e.target.value)} />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Avbryt</Button>
        <Button variant="primary" onClick={submit}>Skicka order</Button>
      </Modal.Footer>
    </Modal>
  )
}

export default function CartPage() {
  const { items, removeItem, clear } = useCart()
  const [show, setShow] = useState(false)

  function confirmOrder(data) {
    setShow(false)
    clear()
    alert('Order skickad. Tack ' + data.name)
  }

  return (
    <div>
      <h3>Kundvagn</h3>
      {items.length === 0 ? <div>Ingen i kundvagn</div> : (
        <ListGroup>
          {items.map(i => (
            <ListGroup.Item key={i.id} className="d-flex justify-content-between align-items-center">
              <div>{i.name}</div>
              <div>
                <Button variant="danger" size="sm" onClick={() => removeItem(i.id)}>Ta bort</Button>
              </div>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}

      <div className="mt-3">
        <Button disabled={items.length===0} onClick={() => setShow(true)}>Beställ</Button>
      </div>

      <OrderModal show={show} onClose={() => setShow(false)} onConfirm={confirmOrder} />
    </div>
  )
}
