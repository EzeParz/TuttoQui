import './App.css'
import { Link, Routes, Route } from 'react-router'
import Inicio from './pages/Inicio'
import Frutas from './pages/Frutas'
import Congelados from './pages/Congelados'
import Verduras from './pages/Verduras'
import Layout from './components/Layout/Layout'
import CarritoPagina from './pages/Carrito'
import Gestion from './components/Gestion/Gestion.jsx'
import Login from './components/Login/Login.jsx'
import ProtectedRoute from './components/ProtectedRoutes/ProtectedRoute.jsx'

function App() {

  return (
    <Layout>
      <Routes>
        <Route  path="/" element={<Inicio />} />
        <Route  path="/frutas" element={<Frutas />} />
        <Route  path="/congelados" element={<Congelados />} />
        <Route  path="/verduras" element={<Verduras />} />
        <Route  path='/carrito' element={<CarritoPagina/>} />
        <Route
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/acceso-denegado"
          element={
            <section className="container py-5">
              <h1>Acceso denegado</h1>
              <p>Tu cuenta no tiene permiso para entrar.</p>
              <Link to="/">Volver al inicio</Link>
            </section>
          }
        />
        <Route  path='/login' element={<Login/>} />
      </Routes>
    </Layout>
  )
}

export default App
