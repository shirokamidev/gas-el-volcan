import { Link } from 'react-router-dom'
import IconoBasurero from '../atoms/IconoBasurero'
import { formatearPrecio } from '../../utils/formatearPrecio'
import { buscarOferta } from '../../utils/preciosOfertas'
import { nombreCategoria } from '../../services/gestionCategorias'

// Cada tarjeta recibe los datos y acciones sin administrar el carrito
function ItemCarrito({ item, sumar, restar, eliminar }) {
    const oferta = buscarOferta(item.id)
    let claseStock = 'texto-stock'
    if (item.alertaStock) {
        claseStock = 'texto-stock texto-peligro fw-bold'
    }

    return (
        <article className="item-carrito">
            <Link to={`/producto/${item.id}`} className="item-imagen">
                <img className="img-producto-carrito" src={item.imagen} alt={item.nombre} />
            </Link>
            <div className="item-detalles-texto">
                <span className="item-categoria">{nombreCategoria(item.categoria)}</span>
                <h2 className="item-nombre">{item.nombre}</h2>
                <p className="mb-0">Código: {item.codigo}</p>
            </div>
            <div className="item-compra">
                <div className="item-precios">
                    <strong className="precio-principal">
                        ${formatearPrecio(item.precioUnitarioVenta)}
                    </strong>
                    {oferta && (
                        <small className="descuento-en-carrito">
                            <span>Oferta -{oferta.porcentaje}%</span>
                            <del>${formatearPrecio(item.precioResidencial)}</del>
                        </small>
                    )}
                    <small className="precio-comercial-carrito"><strong>Comercial: ${formatearPrecio(item.precioComercial)}</strong></small>
                </div>
                <div className="item-controles-stock">
                    <div className="control-cantidad-carrito">
                        <button type="button" aria-label="Restar unidad" onClick={() => restar(item.id)} disabled={item.cantidad <= 1}>−</button>
                        <output>{item.cantidad}</output>
                        <button type="button" aria-label="Sumar unidad" onClick={() => sumar(item.id)} disabled={!Number.isSafeInteger(item.stock) || item.stock < 1 || item.cantidad >= item.stock}>+</button>
                    </div>
                    <span className={claseStock}>{item.mensajeStock}</span>
                </div>
            </div>
            <div className="item-acciones">
                <button
                    type="button"
                    className="btn-eliminar-item"
                    onClick={() => eliminar(item.id)}
                    aria-label={`Quitar ${item.nombre} del carrito`}
                >
                    <IconoBasurero size={22} />
                </button>
            </div>
        </article>
    )
}

export default ItemCarrito
