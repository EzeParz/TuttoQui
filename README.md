# TuttoQui

TuttoQui es una tienda web de frutas, verduras y congelados. La desarrollé como proyecto de frontend para aplicar lo que aprendí en el curso de **React JS de Talento Tech**.

**[Ver demo](https://tutto-qui.vercel.app/)** · **[Ver código en GitHub](https://github.com/EzeParz/TuttoQui)**

---

## Sobre TuttoQui

La idea fue armar una tienda donde se pueda explorar el catálogo por categoría, elegir cantidades y ver cuánto cuesta la compra. También incorporé un panel de gestión para cargar productos, actualizar precios y stock, y eliminar productos del catálogo.

El catálogo empezó con archivos JSON locales. Después conecté **Frutas**, **Verduras** y **Congelados** a Cloud Firestore. La sección de destacados de Inicio sigue leyendo su propio JSON local.

## Funcionalidades

- Catálogo por categorías y sección de productos destacados.
- Tarjetas responsive que se acomodan en una grilla según el ancho de pantalla.
- Carrito con controles para sumar, restar y eliminar productos, con límite de stock.
- Subtotales por producto, total de la compra y contador de unidades.
- Inicio y cierre de sesión con Firebase Authentication.
- Panel de gestión para crear, editar y eliminar productos, con acceso en React limitado al rol `admin`.

## Tecnologías

- React, JavaScript y Vite
- React Router
- CSS Grid, Flexbox, Bootstrap y Bootstrap Icons
- Firebase Authentication y Cloud Firestore
- Git, GitHub y Vercel

## ¿Cómo funciona?

Los componentes de cada categoría llaman a los servicios en `src/services/productosServices.js`. El servicio consulta Firestore y adapta los nombres de los campos al formato que usan las tarjetas. Por ejemplo, convierte `Precio` en `precio`.

El carrito usa **React Context** para compartir productos y cantidades entre las tarjetas, el navbar y la pantalla del carrito. El total se calcula sumando el precio de cada producto multiplicado por su cantidad. El carrito vive en memoria durante la sesión de la app y se reinicia al recargar.

El contexto de autenticación escucha los cambios de sesión y consulta el rol en `UsuariosRoles/{uid}`. La ruta `/gestion` usa ese rol para decidir si muestra el panel. Los permisos de lectura y escritura de la base se configuran en las reglas de Firestore.

## Acceso de prueba

Podés recorrer el catálogo desde la [demo de TuttoQui](https://tutto-qui.vercel.app/) sin iniciar sesión. Para probar el inicio de sesión, usá el ícono de perfil.

```text
Correo: hola@hotmail.com
Contraseña: admin1234
```

La cuenta de prueba tiene acceso de cliente para probar el inicio de sesión y el carrito.


## Capturas de Gestión

El panel de Gestión reúne el formulario y el catálogo. Estas capturas muestran cómo se administran los productos con datos de ejemplo.

### Agregar un producto

El formulario permite elegir la categoría e ingresar el ID, el nombre, el precio, el stock, la URL de la imagen y la descripción.

![Formulario de alta de productos de TuttoQui](docs/capturas/agregar-producto.png)

### Consultar el catálogo

La lista reúne los productos de Congelados, Frutas y Verduras. Cada fila muestra sus datos y las acciones para editar o eliminar.

![Lista de productos con precio, stock y acciones](docs/capturas/lista-productos.png)

### Editar un producto

Al elegir Editar, el formulario se completa con los datos del producto. Se pueden guardar los cambios o cancelar la edición.

![Formulario en modo edición con un producto seleccionado](docs/capturas/editar-producto.png)

### Confirmar la eliminación

Antes de borrar un producto, el panel muestra su nombre y pide confirmar la operación.

![Cuadro de confirmación para eliminar un producto](docs/capturas/confirmar-eliminacion.png)


## Estructura

```text
TuttoQui/
├── public/
│   ├── data/        # Datos locales de productos destacados
│   └── img/         # Imágenes y recursos de marca
├── src/
│   ├── components/  # Navegación, formularios y componentes de producto
│   ├── context/     # Sesión y carrito
│   ├── firestore/   # Configuración de Firebase
│   ├── pages/       # Páginas de la tienda
│   ├── services/    # Consultas y operaciones de productos
│   └── App.jsx      # Rutas de la aplicación
└── README.md
```

## Lo que trabajé en este proyecto

- Composición de componentes y manejo de estado con hooks y Context.
- Consultas asíncronas con estados de carga y error.
- Formularios controlados para crear y editar productos.
- Navegación y rutas protegidas según el rol.
- Diseño responsive y organización del acceso a los datos.

## Autor

**Ezequiel Parziale** · [GitHub](https://github.com/EzeParz) · [LinkedIn](https://www.linkedin.com/in/ezequiel-parziale-400238b2/)

Proyecto realizado como parte de mi portfolio de desarrollo frontend.
