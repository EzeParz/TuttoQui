import { useEffect, useState } from 'react';
import { createProducto, readProductosCongelados, readProductosFrutas, readProductosVerduras, updateProducto, deleteProducto } from '../../services/productosServices.js';
import ListaDeProductosAEditar from '../Producto/ListaDeProductos/ListaDeProductosAEditar.jsx';
import './Gestion.modules.css';
import FormularioProducto from '../FormularioProducto/FormularioProducto.jsx';
import { collection, getDocs, getDoc, setDoc, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firestore/config.js';

const estadoInicialForm = {
    id: '',
    categoria: '',
    nombre: '',
    descripcion: '',
    imagen: '',
    precio: '',
    stock: '',
};

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [productosAEditar, setProductosAEditar] = useState(null);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const respCongelados = await readProductosCongelados();
                const respFrutas = await readProductosFrutas();
                const respVerduras = await readProductosVerduras();
                setProductos([...respCongelados, ...respFrutas, ...respVerduras]);
            } catch (error) {
                console.error(error);
                setError('Error al cargar los productos');
            } finally {
                setCargando(false);
            }
        };

        cargarProductos();
    }, []);

    const manejarCambio = (evento) => {
        const { name, type, checked, value } = evento.target;
        setDatosForm((anterior) => ({
            ...anterior,
            [name]: type === 'checkbox' ? checked : value
        }));
    };
    const manejarEditar = (producto) => {
        setProductosAEditar({ ...producto });
        setDatosForm({
            ...estadoInicialForm,
            ...producto,
            precio: String(producto.precio ?? ''),
            stock: String(producto.stock ?? ''),
        });
    };

    const cancelarEdicion = () => {
        setProductosAEditar(null);
    };
    const manejarEliminar = async (producto) => {
        const confirmacion = window.confirm(`¿Estás seguro de que deseas eliminar el producto "${producto.nombre}"?`);
        if (!confirmacion) {
            return;
        }
        try{
            await deleteProducto(producto);
            setProductos(prevProductos => 
                prevProductos.filter(p => p.id !== producto.id));
                if (productosAEditar && productosAEditar.id === producto.id) {
                    setProductosAEditar(null);
                    setDatosForm(estadoInicialForm);
                    alert('Producto eliminado exitosamente');
                }
        } catch (error) {
            console.error(error);
            alert('Error al eliminar el producto');
        }
    };

    const modoEdicion = Boolean(productosAEditar);


    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const producto = {
            id: datosForm.id.trim(),
            categoria: datosForm.categoria,
            nombre: datosForm.nombre.trim(),
            descripcion: datosForm.descripcion.trim(),
            imagen: datosForm.imagen.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock)
        };

        if (!/^[A-Za-z0-9_-]+$/.test(producto.id) ||
            !producto.categoria ||
            !producto.nombre ||
            !Number.isFinite(producto.precio) ||
            producto.precio <= 0 ||
            datosForm.stock.trim() === '' ||
            !Number.isFinite(producto.stock) ||
            !Number.isInteger(producto.stock) ||
            producto.stock < 0 ||
            !producto.descripcion ||
            !producto.imagen ||
            isNaN(producto.precio) ||
            isNaN(producto.stock)) {
            alert('Por favor, completa todos los campos correctamente antes de enviar el formulario.');
            return;
        };
        try {
            if (productosAEditar) {
                const actualizado = await updateProducto(producto);
                setProductos((prevProductos) => prevProductos.map((p) => (p.id === actualizado.id ? actualizado : p)));

                setProductosAEditar(null);
                alert('Producto actualizado exitosamente');
                setDatosForm(estadoInicialForm);
            } else {
                const creado = await createProducto(producto);

                if (!creado) {
                    alert('Ya existe un producto asi, no se puede crear.');
                    return;
                }
                setProductos(prevProductos => [...prevProductos, creado]);
                alert('Producto creado exitosamente');
                setDatosForm(estadoInicialForm);
            }
        } catch (error) {
            console.error(error);
            alert('Error al crear el producto');
        }
    }


    if (cargando) return <p>Cargando productos…</p>;
    if (error) return <p role="alert">{error}</p>;

    return (
        <>
            <div className="container gestion-container">
                <h1>Gestión de Productos</h1>
                <FormularioProducto
                    datosForm={datosForm}
                    manejarCambio={manejarCambio}
                    manejarEnvio={manejarEnvio}
                    modoEdicion={modoEdicion}
                    onCancelar={cancelarEdicion}

                />
            </div>
            <div className="container gestion-container-1">
                <h2>Lista de Productos</h2>
                <p>En esta sección puedes gestionar los productos disponibles en la tienda. Se muestran todos los productos de las categorías Congelados, Frutas y Verduras.</p>
                <ListaDeProductosAEditar
                    prod={productos}
                    onEditar={manejarEditar}
                    onEliminar={manejarEliminar}
                />
            </div></>
    );
}

export default Gestion;