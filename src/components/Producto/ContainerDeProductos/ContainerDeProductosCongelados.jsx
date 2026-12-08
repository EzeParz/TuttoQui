import React from 'react'
import ListaDeProductos from '../ListaDeProductos/ListaDeProductos'
import { useEffect, useState } from 'react'
import {readProductosCongelados} from '../../../services/productosServices.js'

function ContainerDeProductosCongelados() {

    const [prod, setProd] = useState([])

    const [error, setError] = useState(null);

    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        readProductosCongelados()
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

export default ContainerDeProductosCongelados