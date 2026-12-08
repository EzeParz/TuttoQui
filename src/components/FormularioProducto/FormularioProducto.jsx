
import styles from './FormularioProducto.module.css';

function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  onCancelar,
  deleteProducto,
}) {
  return (
    <form onSubmit={manejarEnvio} className={styles.formulario}>
      <h3>{modoEdicion ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <div>
        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" name="categoria" value={datosForm.categoria} onChange={manejarCambio} required>
          <option value="">Seleccioná una categoría</option>
          <option value="Congelados">Congelados</option>
          <option value="Frutas">Frutas</option>
          <option value="Verduras">Verduras</option>
        </select>
      </div>


      <div>
        <label htmlFor="id">ID: </label>
        <input
          id="id"
          type="text"
          name="id"
          placeholder="Ej: 1234"
          value={datosForm.id}
          onChange={manejarCambio}
          disabled={modoEdicion}
          required
          pattern="[A-Za-z0-9_\-]+"
          title="Solo letras, números, guiones y guiones bajos"
        />
      </div>

      <div>
        <label htmlFor="nombre">Nombre del producto: </label>
        <input
          id="nombre"
          type="text"
          name="nombre"
          placeholder="Ej: Arandanos"
          value={datosForm.nombre}
          onChange={manejarCambio}
          required
          minLength={3}
          maxLength={80}
        />
      </div>

      <div>
        <label htmlFor="precio">Precio: </label>
        <input
          id="precio"
          type="number"
          name="precio"
          placeholder="Ej: 9500"
          value={datosForm.precio}
          onChange={manejarCambio}
          min="0.01"
          step="0.01"
          required
        />
      </div>

      <div>
        <label htmlFor="stock">Stock: </label>
        <input
          id="stock"
          type="number"
          name="stock"
          placeholder="Ej: 5"
          value={datosForm.stock}
          onChange={manejarCambio}
          min="0"
          step="1"
          required
        />
      </div>

      <div>
        <label htmlFor="imagen">Imagen (URL): </label>
        <input
          id="imagen"
          type="url"
          name="imagen"
          placeholder="https://..."
          value={datosForm.imagen}
          onChange={manejarCambio}
        />
      </div>
      
      <div>
        <label htmlFor="descripcion">Descripción del producto: </label>
        <textarea
          id="descripcion"
          name="descripcion"
          placeholder="Ej: Bolsa de 500g/1kg ..."
          value={datosForm.descripcion}
          onChange={manejarCambio}
          required
          minLength={10}
          maxLength={80}
          rows={3}
        />
      </div>
      
{/*       <div>
			    <label htmlFor="oferta">Producto en oferta</label>			
			    <input
			        id="oferta"
			        type="checkbox"
			        name="oferta"
			        checked={datosForm.oferta}
			        onChange={manejarCambio}
			    />
			</div> */}

      <button type="submit">
        {modoEdicion ? "Actualizar producto" : "Guardar producto"}
      </button>


      {modoEdicion && (
        <button type="button" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  );
}

export default FormularioProducto;