import React from 'react'
import './ListaDeProductos.css'

function ListaDeProductosAEditar({ prod, onEditar, onEliminar }) {

    if (prod.lenght === 0) {
        return <p>No hay productos cargados</p>

    }
    return (
        <div className="lista-de-productos-a-editar">
            <div className="encabezado-productos">
                <span>Foto</span>
                <span>ID</span>
                <span>Nombre</span>
                <span>Precio</span>
                <span>Stock</span>
                <span>Descripción</span>
                <span>URL de imagen</span>
                <span>Acciones</span>
            </div>
            {prod.map((producto) => (
                <li key={producto.id}>
                    <img src={producto.imagen} alt={producto.nombre} />
                    <span>{producto.id}</span>
                    <span>{producto.nombre}</span>
                    <span>{producto.precio}</span>
                    <span>{producto.stock}</span>
                    <span>{producto.descripcion}</span>
                    <span>{producto.imagen}</span>

                    <div className="acciones">
                        <button onClick={() => onEditar(producto)}>
                            <i className="bi bi-pencil-square"></i>
                        </button>
                        <button onClick={() => onEliminar(producto)}>
                            <i className="bi bi-trash"></i>
                        </button>
                    </div>
                    
                </li>
            ))}
        </div>
    )
}

export default ListaDeProductosAEditar
