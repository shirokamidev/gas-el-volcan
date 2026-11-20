import { Row, Col } from 'react-bootstrap'

// Presenta las ofertas con una portada corporativa de ancho completo
function OfertasContenido({ disponibles, TarjetaProducto }) {
    let ofertasVisibles = []
    if (Array.isArray(disponibles)) ofertasVisibles = disponibles.filter(Boolean)

    return (
        <main className="pagina-nueva pagina-ofertas">
            <section className="ofertas-hero">
                <div className="contenedor ofertas-hero-contenido">
                    <div className="ofertas-hero-textos">
                        <span className="etiqueta-capsula">PRECIOS ESPECIALES</span>
                        <h1>Ofertas para tu hogar</h1>
                        <p>Encuentra oportunidades para tu hogar en nuestra selección de productos.</p>
                    </div>
                    <div className="ofertas-hero-sello">
                        <strong>Hasta 20%</strong>
                        <span>de descuento</span>
                    </div>
                </div>
            </section>
            <div className="contenedor">
                <h2 className="ofertas-titulo-listado">Ofertas exclusivas</h2>
                <Row className="g-4 ofertas-listado">
                    {ofertasVisibles.map(producto => (
                        <Col xs={12} sm={6} lg={3} key={producto.id}>
                            <TarjetaProducto producto={producto} />
                        </Col>
                    ))}
                </Row>
            </div>
        </main>
    )
}

export default OfertasContenido
