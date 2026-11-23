import IconoBasurero from '../atoms/IconoBasurero'
import { Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatearPrecio } from '../../utils/formatearPrecio'

// Inventario, límites de stock y acciones de productos
function AdminTablaProductos({ productos, buscar, setBuscar, eliminar, soloLectura = false }) {
    return (
        <section className="admin-tarjeta">
            <div className="admin-herramientas">
                <label htmlFor="admin-buscar-producto">Buscar producto</label>
                <input
                    id="admin-buscar-producto"
                    type="search"
                    placeholder="Código o nombre"
                    value={buscar}
                    onChange={evento => setBuscar(evento.target.value)}
                />
                {!soloLectura && <Link to="/admin/productos/nuevo" className="boton boton-naranja">
                    NUEVO PRODUCTO
                </Link>}
            </div>
            <div className="admin-tabla-desplazable">
                <table className="admin-tabla">
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Residencial</th>
                            <th>Comercial</th>
                            <th>Stock</th>
                            <th>Stock crítico</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map(producto => {
                            let claseStock = ''
                            if (producto.stockEnAlerta) {
                                claseStock = 'texto-peligro fw-bold'
                            }
                            const stockInvalido = producto.stock === null || producto.stock === undefined ||
                                String(producto.stock).trim() === '' ||
                                !Number.isSafeInteger(Number(producto.stock)) || Number(producto.stock) < 0 ||
                                String(producto.stockMostrado).startsWith('-') ||
                                String(producto.stockMostrado).includes('NaN')
                            return (
                                <tr key={producto.id}>
                                    <td>{producto.codigo}</td>
                                    <td><strong>{producto.nombre}</strong></td>
                                    <td>{producto.categoria}</td>
                                    <td>${formatearPrecio(producto.precioResidencial)}</td>
                                    <td>${formatearPrecio(producto.precioComercial)}</td>
                                    <td className={claseStock}>
                                        <span className="admin-sin-salto">{stockInvalido && 'Stock inválido'}{!stockInvalido && producto.stockMostrado}</span>
                                    </td>
                                    <td>{producto.limiteCritico}</td>
                                    <td>
                                        <div className="admin-acciones">
                                            {soloLectura && <Link to={`/producto/${producto.id}`}>Ver detalle</Link>}
                                            {!soloLectura && <Link
                                                className="admin-icono-enlace"
                                                to={`/admin/productos/editar/${producto.id}`}
                                                aria-label={`Editar ${producto.nombre}`}
                                            >
                                                <Pencil size={17} aria-hidden="true" />
                                                <span className="visually-hidden">Editar</span>
                                            </Link>}
                                            {!soloLectura && <button
                                                type="button"
                                                onClick={() => eliminar(producto.id, producto.nombre)}
                                                aria-label={`Eliminar ${producto.nombre}`}
                                            >
                                                <IconoBasurero size={18} />
                                                <span className="visually-hidden">Eliminar</span>
                                            </button>}
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
            {productos.length === 0 && (
                <p className="aviso-vacio">No se encontraron productos.</p>
            )}
        </section>
    )
}

export default AdminTablaProductos
