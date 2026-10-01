import { Link } from 'react-router-dom'
import { Row, Col } from 'react-bootstrap'
import IconoBasureroVacio from '../atoms/IconoBasureroVacio'
import ItemCarrito from '../molecules/ItemCarrito'
import ResumenCarrito from './ResumenCarrito'

// Composición visual de las secciones del carrito
function CarritoContenido({ carrito, subtotal, total, descuento, cupon, setCupon,
    mensajeCupon, formularioCupon, aplicarCupon, sumar, restar, eliminar, vaciar, continuar, compraValida = true }) {
    return (
        <main className="seccion-fondo-gris pagina-carrito">
            <div className="contenedor">
                <h1 className="titulo-carrito">Mi carrito de compras</h1>
                {carrito.length === 0 && (
                    <section className="estado-carrito-vacio">
                        <h2>Tu carrito está vacío</h2>
                        <p>Explora nuestros productos y encuentra lo que necesitas para tu hogar.</p>
                        <Link className="boton boton-naranja" to="/productos">VER PRODUCTOS</Link>
                    </section>
                )}
                {carrito.length > 0 && (
                    <Row className="g-4">
                        <Col xs={12} lg={8}>
                            <div className="lista-productos-carrito">
                                {carrito.map(item => (
                                    <ItemCarrito
                                        key={item.id}
                                        item={item}
                                        sumar={sumar}
                                        restar={restar}
                                        eliminar={eliminar}
                                    />
                                ))}
                            </div>
                            <div className="acciones-carrito">
                                <button
                                    type="button"
                                    className="boton boton-vaciar-carrito"
                                    onClick={vaciar}
                                >
                                    <IconoBasureroVacio /> VACIAR CARRITO
                                </button>
                            </div>
                        </Col>
                        <Col xs={12} lg={4}>
                            <ResumenCarrito
                                subtotal={subtotal}
                                total={total}
                                descuento={descuento}
                                cupon={cupon}
                                setCupon={setCupon}
                                mensajeCupon={mensajeCupon}
                                formularioCupon={formularioCupon}
                                aplicarCupon={aplicarCupon}
                                continuar={continuar}
                                compraValida={compraValida}
                            />
                        </Col>
                    </Row>
                )}
            </div>
        </main>
    )
}

export default CarritoContenido
