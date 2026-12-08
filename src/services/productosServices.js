import { collection, doc, getDocs, runTransaction, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firestore/config.js';

const productosDbCongelados = collection(db, 'Congelados');
const productosDbFrutas = collection(db, 'Frutas');
const productosDbVerduras = collection(db, 'Verduras');

export const readProductosCongelados = () => {
    return getDocs(productosDbCongelados).then((resp) =>
        resp.docs.map((doc) => {
            const { Nombre, Descripcion, Imagen, Precio, Stock, categoria } = doc.data();

            return {
                id: doc.id,
                categoria: 'Congelados',
                nombre: Nombre,
                descripcion: Descripcion,
                imagen: Imagen,
                precio: Precio,
                stock: Stock,
            };
        })
    );
};

export const readProductosFrutas = () => {
    return getDocs(productosDbFrutas).then((resp) =>
        resp.docs.map((doc) => {
            const { Nombre, Descripcion, Imagen, Precio, Stock, categoria} = doc.data();

            return {
                id: doc.id,
                categoria: 'Frutas',
                nombre: Nombre,
                descripcion: Descripcion,
                imagen: Imagen,
                precio: Precio,
                stock: Stock,
            };
        })
    );
};

export const readProductosVerduras = () => {
    return getDocs(productosDbVerduras).then((resp) =>
        resp.docs.map((doc) => {
            const { Nombre, Descripcion, Imagen, Precio, Stock, categoria } = doc.data();

            return {
                id: doc.id,
                categoria: 'Verduras',
                nombre: Nombre,
                descripcion: Descripcion,
                imagen: Imagen,
                precio: Precio,
                stock: Stock,
            };
        })
    );
};

export const createProducto = (producto) => {
    const { id, categoria, nombre, descripcion, imagen, precio, stock } = producto;

    if (!['Congelados', 'Frutas', 'Verduras'].includes(categoria)) {
        throw new Error('Categoría inválida');
    }

    const productoRef = doc(db, categoria, id);

    return runTransaction(db, (transaccion) =>
        transaccion.get(productoRef).then((documento) => {
            if (documento.exists()) return null;

            transaccion.set(productoRef, {
                Nombre: nombre,
                Descripcion: descripcion,
                Imagen: imagen,
                Precio: precio,
                Stock: stock
            });
            return producto;
        })
    );
};

export const updateProducto = async (producto) => {
    const { id, categoria, nombre, descripcion, imagen, precio, stock } = producto;
    const productoRef = doc(db, categoria, id);

    await updateDoc(productoRef, {
        Nombre: nombre,
        Descripcion: descripcion,
        Imagen: imagen,
        Precio: precio,
        Stock: stock
    });
    return {...producto, id: id};
}

export const deleteProducto = async (producto) => {
    const { id, categoria } = producto;
    const productoRef = doc(db, categoria, id);

    await deleteDoc(productoRef);
}
