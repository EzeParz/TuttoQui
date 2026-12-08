import React from 'react'
import Header from '../components/Header/Header'
import './pages.css'
import ContainerDeProductosDestacados from '../components/Producto/ContainerDeProductos/ContainerDeProductosDestacados'

function Inicio() {
  return (
    <div>
        <Header/>
        <div className="main-content">
            <h2 className="tituloInicio my-3">Productos destacados</h2>
            <ContainerDeProductosDestacados />
        </div>
    </div>
  )
}

export default Inicio
