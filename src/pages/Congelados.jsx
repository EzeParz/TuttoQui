import React from 'react'
import ContainerDeProductosCongelados from '../components/Producto/ContainerDeProductos/ContainerDeProductosCongelados'
import './pages.css'

function Congelados() {
  return (
    <div className='main-content'>
        <h1 className="tituloInicio my-5">Congelados</h1>
        <ContainerDeProductosCongelados />
    </div>
  )
}

export default Congelados