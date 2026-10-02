import { Link } from 'react-router-dom'
import { Col, Row } from 'react-bootstrap'
import ControlCantidad from '../molecules/ControlCantidad'
import { buscarOferta } from '../../utils/preciosOfertas'
import { formatearPrecio } from '../../utils/formatearPrecio'

// Información y controles del producto
function DetalleProductoContenido({ producto, nombreCategoria, rutaCategoria, stockBajo,
    precioResidencialFormateado, precioComercialFormateado, productosRelacionados,
    TarjetaProducto, cantidad, restar, sumar, handleAgregar }) {
    if (!producto) {
        return <main className="contenedor detalle-no-encontrado">
            <h1>Producto no encontrado</h1>
            <Link to="/productos" className="boton boton-naranja">VER PRODUCTOS</Link>
        </main>
    }

    const oferta = buscarOferta(producto.id)

    return <main className="pagina-detalle-producto">
        <section className="seccion-detalle-blanca">
            <div className="contenedor layout-detalle">
                <nav className="ruta-navegacion" aria-label="Ruta de navegación">
                    <span className="ruta-segmento"><Link to="/">Inicio</Link></span>
                    <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to="/productos">Productos</Link></span>
                    <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to={rutaCategoria}>{nombreCategoria}</Link></span>
                    <span className="ruta-separador" aria-hidden="true">›</span><span aria-current="page">{producto.nombre}</span>
                </nav>
                <div className="detalle-principal">
                    <div className="bloque-imagen-detalle">
                        <img src={producto.imagen} alt={producto.nombre} className="imagen-detalle-producto" />
                    </div>
                    <div className="columna-informacion">
                        <strong className="categoria-detalle">{nombreCategoria}</strong>
                        <h1 className="titulo-detalle">{producto.nombre}</h1>
                        <p className="descripcion-detalle">{producto.descripcion}</p>
                        <div className="detalle-compra">
                            <div className="bloque-precios-detalle">
                                {oferta && <p className="detalle-oferta"><strong>Oferta {oferta.porcentaje}%</strong> <del>${formatearPrecio(producto.precioResidencial)}</del></p>}
                                <p className="precio-residencial-detalle"><strong>${precioResidencialFormateado}</strong></p>
                                <p className="precio-comercial-detalle">Precio comercial: ${precioComercialFormateado}</p>
                            </div>
                            <p className="meta-producto">
                                {stockBajo && producto.stock > 0 && <strong className="alerta-stock">¡Últimas {producto.stock} unidades!</strong>}
                                {!stockBajo && producto.stock > 0 && <span>Disponibles: {producto.stock} unidades</span>}
                                {producto.stock === 0 && <strong className="alerta-stock">Sin stock disponible</strong>}
                            </p>
                            <div className="bloque-controles-detalle">
                                <label className="etiqueta-cantidad-detalle">Cantidad</label>
                                <ControlCantidad nombreProducto={producto.nombre} stock={producto.stock}
                                    cantidad={cantidad} restar={restar} sumar={sumar} />
                                <button type="button" className="boton boton-naranja boton-bloque"
                                    onClick={handleAgregar} disabled={!Number.isSafeInteger(producto.stock) || producto.stock < 1}>AGREGAR AL CARRITO</button>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="ficha-caracteristicas" aria-labelledby="titulo-caracteristicas">
                    <h2 id="titulo-caracteristicas" className="subtitulo-detalle"><strong>Características del producto</strong></h2>
                    <ul className="lista-especificaciones">
                        {producto.tipo && <li><strong>Tipo:</strong> {producto.tipo}</li>}
                        <li><strong>Código:</strong> {producto.codigo}</li>
                        <li><strong>Categoría:</strong> {nombreCategoria}</li>
                    </ul>
                </section>
            </div>
        </section>
        {productosRelacionados.length > 0 && <section className="seccion-relacionados-gris">
            <div className="contenedor">
                <h2 className="titulo-relacionados"><strong>Productos relacionados</strong></h2>
                <Row className="g-4 justify-content-center">
                    {productosRelacionados.map(item => <Col key={item.id} xs={12} md={6} lg={4}>
                        <TarjetaProducto producto={item} />
                    </Col>)}
                </Row>
            </div>
        </section>}
    </main>
}
export default DetalleProductoContenido
