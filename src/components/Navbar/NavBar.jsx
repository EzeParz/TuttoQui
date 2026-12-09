import { Link } from 'react-router'
const logo = '/img/logo/logo-tuttoqui-redisenado.png'
import React from 'react'
import './NavBar.css'
import { useCarrito } from '../../context/CarritoContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'


function NavBar() {
  const { carrito } = useCarrito();
  const totalItems = carrito.reduce((total, item) => total + item.quantity, 0);

  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-xl navbar-light bg-light01 sticky-top" aria-label="Navegación principal">
      <div className="container">
        <Link className="navbar-brand logoNav" to="/">
          <img className="logo" src={logo} alt="TuttoQui - Inicio" />
        </Link>

        <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir o cerrar el menú">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse nav-items" id="menu">
          <ul className="navbar-nav gap-2 gap-xxl-3">
            <li className="nav-item">
              <Link className="nav-link nav-li-animacion" to="/congelados">
                CONGELADOS
              </Link>
            </li>
            <li className="nav-item ">
              <Link className="nav-link nav-li-animacion" to="/frutas">
                FRUTAS
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-li-animacion" to="/verduras">
                VERDURAS
              </Link>
            </li>
            {user?.rol === 'admin' && (
              <li className='nav-item'>
                <Link to="/gestion" className="nav-link nav-li-animacion">
                  GESTION PRODUCTOS
                </Link>
              </li>
            )}

          </ul>

          <ul className="navbar-nav nav-actions">
            {/* <li className="nav-item">
              <a href="" className="nav-link nav-li-animacion">PERFIL</a>
            </li> */}




            {user ? (
              <>
                <span>Hola <strong>{user.rol === 'admin' ? 'Admin' : (user.nombre || user.email)}</strong></span>



                <button onClick={logout} className="btn btn-outline-danger">
                  Cerrar sesión
                </button>

              </>
            ) : (
              <Link to="/login" className="nav-link nav-li-animacion d-inline-flex align-items-center">
                <i className="bi bi-person-fill fs-4 p-1" aria-hidden="true"></i>
              </Link>

            )}
            <li className="nav-item">
              <Link to="/carrito" className="nav-link nav-li-animacion">
                <span className="d-inline-flex align-items-center gap-2">
                  <i className="bi bi-basket3-fill fs-5" aria-hidden="true" />
                  <span>{totalItems}</span>
                </span>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  )
}

export default NavBar

