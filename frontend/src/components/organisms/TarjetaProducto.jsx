import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ControlCantidad from '../molecules/ControlCantidad'
import { nombreCategoria } from '../../services/gestionCategorias'

import '../../assets/css/utils/tarjeta-producto.css'

// Tarjeta de producto del catálogo
// Presentación de la tarjeta con datos y acciones recibidas por props
function TarjetaProducto({ producto, cantidad, restar, sumar, handleAgregar, precioResidencialFormateado, precioComercialFormateado, rutaDetalle, oferta, precioAnterior }) {
    if (!producto) return null
    const disponible = Number.isSafeInteger(producto.stock) && producto.stock > 0

    return (
        <Card as="article" className="tarjeta-producto h-100">
            <Link to={rutaDetalle} className="producto-enlace-img" aria-label={`Ver detalle de ${producto.nombre}`}>
                <Card.Img
                    variant="top"
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="producto-img img-fluid"
                />
            </Link>

            <Card.Body className="d-flex flex-column align-items-center w-100 p-0 text-center">
                <span className="producto-categoria">{nombreCategoria(producto.categoria)}</span>
                <Card.Title as="h3" className="producto-nombre">
                    {producto.nombre}
                </Card.Title>

                <Card.Text className="producto-detalle">
                    {producto.descripcion}
                </Card.Text>

                <div className="producto-precios mt-auto">
                    {oferta && <div className="oferta-precio-etiqueta"><span>OFERTA -{oferta.porcentaje}%</span><del>${precioAnterior}</del></div>}
                    <h4 className="precio-principal">
                        Residencial: ${precioResidencialFormateado}
                    </h4>
                    <h5 className="precio-secundario">
                        Comercial: ${precioComercialFormateado}
                    </h5>
                </div>

                <div className="producto-controles w-100 mt-3">
                    <ControlCantidad nombreProducto={producto.nombre} stock={producto.stock} cantidad={cantidad} restar={restar} sumar={sumar} />

                    <Button
                        type="button"
                        className="boton boton-naranja boton-bloque w-100"
                        onClick={handleAgregar}
                        disabled={!disponible}
                    >
                        AGREGAR AL CARRITO
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default TarjetaProducto
