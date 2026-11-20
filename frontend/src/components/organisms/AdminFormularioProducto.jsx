import { useState } from 'react'
import CampoImagenAdmin from '../molecules/CampoImagenAdmin'
import { Link } from 'react-router-dom'
import CampoAdmin from '../molecules/CampoAdmin'
import { cargarCategorias } from '../../services/categoriasLocales'

// Campos administrativos de producto para alta y edición
function AdminFormularioProducto({ datos, cambiar, guardar, error, errores, edicion }) {
    const [cargandoImagen, setCargandoImagen] = useState(false)
    const opcionesCategorias = [
        { valor: '', etiqueta: 'Selecciona una categoría' },
        ...cargarCategorias().map(item => ({ valor: item.valor, etiqueta: item.label }))
    ]
    return (
        <form className="admin-tarjeta admin-formulario" onSubmit={guardar} noValidate>
            <div className="admin-formulario-grilla">
                <CampoAdmin etiqueta="Código" nombre="codigo" valor={datos.codigo} cambiar={cambiar} error={errores.codigo} />
                <CampoAdmin etiqueta="Nombre del producto" nombre="nombre" valor={datos.nombre} cambiar={cambiar} error={errores.nombre} />
                <CampoAdmin etiqueta="Categoría" nombre="categoria" valor={datos.categoria} cambiar={cambiar} opciones={opcionesCategorias} error={errores.categoria} />
                <CampoAdmin etiqueta="Precio residencial" nombre="precioResidencial" valor={datos.precioResidencial} cambiar={cambiar} tipo="number" minimo="1" error={errores.precioResidencial} />
                <CampoAdmin etiqueta="Precio comercial" nombre="precioComercial" valor={datos.precioComercial} cambiar={cambiar} tipo="number" minimo="1" error={errores.precioComercial} />
                <CampoAdmin etiqueta="Stock actual (Opcional)" obligatorio={false} detalle="Si se deja vacío, se registrará con 0 unidades." nombre="stock" valor={datos.stock} cambiar={cambiar} tipo="number" minimo="0" error={errores.stock} />
                <CampoAdmin etiqueta="Stock crítico (Opcional)" nombre="stockCritico" obligatorio={false} valor={datos.stockCritico} cambiar={cambiar} tipo="number" minimo="0" detalle="Opcional. Solo números enteros desde 0. Se avisará al llegar al valor indicado." error={errores.stockCritico} />
                <CampoImagenAdmin imagen={datos.imagen} cambiar={valor => cambiar('imagen', valor)} alCargar={setCargandoImagen} />
            </div>
            <div className="admin-campo">
                <label htmlFor="admin-descripcion">Descripción del producto (Opcional)</label>
                <textarea id="admin-descripcion" rows="5" maxLength="500" value={datos.descripcion} onChange={evento => cambiar('descripcion', evento.target.value)} aria-invalid={Boolean(errores.descripcion)} />
                <small>Opcional. Máximo 500 caracteres. {datos.descripcion.length} / 500</small>
                {errores.descripcion && <small className="admin-error-campo" role="alert">{errores.descripcion}</small>}
            </div>
            {error && <p className="admin-error" role="alert">{error}</p>}
            <div className="admin-pie-formulario">
                <button type="submit" disabled={cargandoImagen} className="boton boton-naranja">{edicion && 'GUARDAR CAMBIOS'}{!edicion && 'CREAR PRODUCTO'}</button>
                <Link className="boton boton-borde-oscuro" to="/admin/productos">CANCELAR</Link>
            </div>
        </form>
    )
}

export default AdminFormularioProducto
