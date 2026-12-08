import React from 'react'
import ContainerDeProductosVerduras from '../components/Producto/ContainerDeProductos/ContainerDeProductosVerduras'
import './pages.css'


function Verduras() {
  return (
    <div className='main-content'>
        <h1 className="tituloInicio my-5">Verduras</h1>
        <ContainerDeProductosVerduras />
    </div>
  )
}

export default Verduras