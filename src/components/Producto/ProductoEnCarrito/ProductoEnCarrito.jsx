import React from 'react'
import './ProductoEnCarrito.css'
import { useCarrito } from '../../../context/CarritoContext.jsx'

function ProductoEnCarrito({ item }) {
    const { cambiarCantidad, eliminarDelCarrito } = useCarrito();
    const { id, imagen, nombre, precio, quantity, stock } = item;
    const subtotal = precio * quantity;

    return (
        <div className="producto-en-carrito">
            <img src={imagen} alt={nombre} />
            <h3>{nombre}</h3>
            <p>Unidades:</p>
            <button type="button" aria-label={`Restar una unidad de ${nombre}`} disabled={quantity <= 1} onClick={() => cambiarCantidad(id, -1)}>−</button>
            <span>{quantity}</span>
            <button type="button" aria-label={`Sumar una unidad de ${nombre}`} disabled={quantity >= stock} onClick={() => cambiarCantidad(id, 1)}>+</button>
            <p>Precio por unidad: ${precio.toFixed(2)}</p>
            <p><strong>Subtotal: ${subtotal.toFixed(2)}</strong></p>
            <button type="button" onClick={() => eliminarDelCarrito(item.id)}>
                Eliminar
            </button>
        </div>
    );
}

export default ProductoEnCarrito