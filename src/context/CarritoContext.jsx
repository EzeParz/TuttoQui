import { createContext, useContext } from 'react'
import { useState } from 'react'

//contexto para el modo de luz y modo oscuro
export const CarritoContext = createContext();

//consumer
export const useCarrito = () => {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error('useCarrito debe usarse dentro de un Provider');
    }
    return context;
}

//provider
export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    const agregarAlCarrito = (producto, cantidad) => {
        if (producto.stock <= 0) return;

        setCarrito((carritoAnterior) => {
            const existente = carritoAnterior.find((item) => item.id === producto.id);

            if (!existente) {
                return [
                    ...carritoAnterior,
                    { ...producto, quantity: Math.min(cantidad, producto.stock) },
                ];
            }

            return carritoAnterior.map((item) =>
                item.id === producto.id
                    ? {
                        ...item,
                        quantity: Math.min(item.quantity + cantidad, producto.stock),
                    }
                    : item
            );
        });
    };

    const cambiarCantidad = (id, cambio) => {
        setCarrito((anterior) =>
            anterior.map((item) => {
                if (item.id !== id) return item;

                const quantity = Math.max(1, Math.min(item.quantity + cambio, item.stock));
                return quantity === item.quantity ? item : { ...item, quantity };
            })
        );
    };


    const eliminarDelCarrito = (id) => {
        setCarrito((anterior) => anterior.filter((item) => item.id !== id));
    };

    return (
        <CarritoContext.Provider value={{ carrito, agregarAlCarrito, cambiarCantidad, eliminarDelCarrito }}>
            {children}
        </CarritoContext.Provider>
    );
}

