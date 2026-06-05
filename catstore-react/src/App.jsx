import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SiteNav from './components/SiteNav'
import Home from './pages/Home'
import About from './pages/About'
import Cats from './pages/Cats'
import CatDetail from './pages/CatDetail'
import CartPage from './pages/CartPage'

export default function App() {
  return (
    <div>
      <SiteNav />
      <main className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cats" element={<Cats />} />
          <Route path="/cats/:id" element={<CatDetail />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  )
}
