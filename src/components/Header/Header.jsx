import React from 'react'
const header = '/img/header-rojo-negro.png'

function Header() {
  return (
    <div className="container">
        <img className="img-fluid w-100 d-block" src={header} alt="Imagen de encabezado" />
    </div>
  )
}

export default Header