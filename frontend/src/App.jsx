import React from 'react'

import { BrowserRouter,Routes,Route } from 'react-router-dom'

import NavBar from './components/NavBar'
import Home from './pages/Home'
import Products from './pages/Products'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
