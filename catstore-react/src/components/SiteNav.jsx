import React from 'react'
import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'
import { useCart } from '../context/CartContext'

export default function SiteNav() {
  const { items } = useCart()

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>CatStore</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <LinkContainer to="/cats">
              <Nav.Link>Katter</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/about">
              <Nav.Link>Ägare</Nav.Link>
            </LinkContainer>
          </Nav>
          <Nav>
            <LinkContainer to="/cart">
              <Nav.Link aria-label="Gå till kundvagn">
                Kundvagn {items.length > 0 && <Badge bg="primary">{items.length}</Badge>}
              </Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
