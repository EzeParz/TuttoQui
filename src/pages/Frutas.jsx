import React from 'react'
import ContainerDeProductosFrutas from '../components/Producto/ContainerDeProductos/ContainerDeProductosFrutas'
import './pages.css'

function Frutas() {
  return (
    <div>
        <h1 className="tituloInicio my-5">Frutas</h1>
        <ContainerDeProductosFrutas />
    </div>
  )
}

export default Frutas