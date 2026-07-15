import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Footer from './components/Footer'
import Header from './components/Header'
import Inicio from './pages/Inicio'
import Laptop from './pages/Laptop'
import Movil from './pages/Movil'
import Tienda from './pages/Tienda'
import Detalle from './pages/Detalle'
import Busqueda from './pages/Busqueda'
import Error404 from './pages/Error404'

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/laptop" element={<Laptop />} />
            <Route path="/movil" element={<Movil />} />
            <Route path="/tienda" element={<Tienda />} />
            <Route path="/detalle/:id" element={<Detalle />} />
            <Route path="/buscar" element={<Busqueda />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App