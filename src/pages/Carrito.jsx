import { useCarrito } from '../context/CarritoContext.jsx'
import ProductoEnCarrito from '../components/Producto/ProductoEnCarrito/ProductoEnCarrito.jsx'
import './pages.css'
export default function PaginaCarrito() {
  const { carrito } = useCarrito();
  const total = carrito.reduce(
    (acumulado, item) => acumulado + item.precio * item.quantity,
    0
  );

  return (
    <section className="main-content">
      <h1 className="tituloInicioCarrito my-5">Tus Productos Seleccionados</h1>
      {carrito.length === 0 ? (
        <p className="pCart my-3">Tu carrito está vacío.</p>
      ) : (
        <ul>
          {carrito.map((item) => (
            <li key={item.id}>
              <ProductoEnCarrito item={item} />
            </li>
          ))}
        </ul>
      )}
      {carrito.length > 0 && (
        <div className="d-flex justify-content-end mt-4">
          <div className="d-flex flex-wrap align-items-center gap-3 rounded px-5 py-3">
            <span className="fw-semibold fs-2">Total del carrito</span>
            <strong className="fs-3">${total.toFixed(2)}</strong>
          </div>
        </div>
      )}
    </section>
  );
}
