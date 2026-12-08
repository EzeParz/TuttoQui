import React from 'react'
import ListaDeProductos from '../ListaDeProductos/ListaDeProductos'
import { useEffect, useState } from 'react'
import {readProductosVerduras} from '../../../services/productosServices.js'

function ContainerDeProductosVerduras() {

    const [prod, setProd] = useState([])

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        readProductosVerduras()
            .then((resp) => {
                setProd(resp);
            })
            .catch((error) => {
                console.error(error);
                setError('Error al cargar los productos');
            })
            .finally(() => {
                setCargando(false);
            });
    }, []);

    if (cargando) return <p>Cargando productos…</p>;
    if (error) return <p role="alert">{error}</p>;

    return (
        <ListaDeProductos prod={prod} />
    )
}

export default ContainerDeProductosVerduras