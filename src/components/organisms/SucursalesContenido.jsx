import { Button, Col, Container, Form, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import bannerSucursales from '../../assets/images/sucursales/banner-sucursales.png'

// Presentación del buscador, el directorio y el mapa de sucursales
function SucursalesContenido({
    region,
    comuna,
    zonaSeleccionada,
    puntoSeleccionado,
    versionSeleccion,
    zonaActiva,
    comunasDisponibles,
    puntosZona,
    zonasDisponibles,
    regionesVolcan,
    MapaSucursales,
    cambiarRegion,
    cambiarComuna,
    buscarZona,
    seleccionarZona,
    seleccionarPunto,
    regresarListado
}) {
    let zonasVisibles = []
    if (Array.isArray(zonasDisponibles)) zonasVisibles = zonasDisponibles.filter(Boolean)

    return (
        <>
            {/* Banner informativo */}
            <section className="seccion-banner-gris">
                <Container fluid className="contenedor">
                    <img
                        src={bannerSucursales}
                        alt="Siempre hay un Punto Volcán cerca de ti"
                        className="imagen-banner img-fluid"
                    />
                </Container>
            </section>

            {/* Buscador de sucursales */}
            <section id="seccion-busqueda" className="seccion-buscador">
                <Container fluid className="contenedor">
                    <h2 className="titulo-buscador fw-bold">Encuentra tu Punto Volcán más cercano</h2>

                    <Form className="formulario-buscador" onSubmit={buscarZona}>
                        <Row className="g-3 align-items-center">
                            <Col xs={12} md={6} lg={5}>
                                <Form.Select
                                    aria-label="Selecciona tu región"
                                    value={region}
                                    onChange={(evento) => cambiarRegion(evento.target.value)}
                                >
                                    <option value="" disabled>Selecciona tu región...</option>
                                    {regionesVolcan.map(item => (
                                        <option key={item.valor} value={item.valor}>{item.texto}</option>
                                    ))}
                                </Form.Select>
                            </Col>
                            <Col xs={12} md={6} lg={5}>
                                <Form.Select
                                    aria-label="Selecciona tu comuna"
                                    value={comuna}
                                    disabled={!region}
                                    onChange={cambiarComuna}
                                >
                                    <option value="" disabled>Selecciona tu comuna...</option>
                                    {comunasDisponibles.map(item => (
                                        <option key={item.valor} value={item.valor}>{item.texto}</option>
                                    ))}
                                </Form.Select>
                            </Col>
                            <Col xs={12} lg={2}>
                                <Button type="submit" className="boton boton-naranja boton-buscar border-0 w-100">
                                    Buscar
                                </Button>
                            </Col>
                        </Row>
                    </Form>
                </Container>
            </section>

            {/* Directorio y mapa interactivo */}
            <section id="seccion-mapa-directorio" className="seccion-mapa-directorio">
                <Container fluid className="contenedor">
                    <Row className="grilla-directorio g-4 align-items-stretch">
                        {/* Columna del mapa */}
                        <Col xs={12} lg={8} className="columna-mapa">
                            <MapaSucursales
                                regionSeleccionada={region}
                                zonaSeleccionada={zonaSeleccionada}
                                puntoSeleccionado={puntoSeleccionado}
                                versionSeleccion={versionSeleccion}
                                onSeleccionarPunto={seleccionarPunto}
                            />
                        </Col>

                        {/* Columna de navegación de sucursales */}
                        <Col xs={12} lg={4} className="columna-lista">
                            {!zonaActiva && (
                                <nav className="vista-lista-general" aria-label="Zonas de atención">
                                    {zonasVisibles.map(zona => (
                                        <button
                                            key={zona.id}
                                            type="button"
                                            className="tarjeta-resumen"
                                            onClick={() => seleccionarZona(zona.id)}
                                        >
                                            <span className="titulo-naranja">{zona.nombre}</span>
                                            <span className="texto-direccion">{zona.descripcion}</span>
                                        </button>
                                    ))}
                                </nav>
                            )}
                            {zonaActiva && (
                                <section id="detalle-sucursal" className="vistas-detalles" aria-live="polite">
                                    {/* Renderizado dinámico para información extendida */}
                                    <article className="detalle-card">
                                        <header className="tarjeta-detalle-encabezado">
                                            <h3 className="titulo-naranja">{zonaActiva.nombre}</h3>
                                            <p className="texto-direccion">{zonaActiva.descripcion}</p>
                                        </header>
                                        <div className="tarjeta-detalle-cuerpo">
                                            <h4 className="fw-bold">Haz tu pedido de gas aquí:</h4>
                                            <p className="dato-despacho">{zonaActiva.horario}</p>
                                            <p className="dato-despacho">Tiempo estimado: {zonaActiva.tiempoEstimado}</p>

                                            {/* Listado de puntos de atención asociados a la zona */}
                                            <div>
                                                <h4 className="fw-bold">Puntos de atención:</h4>
                                                <ul className="lista-puntos-atencion">
                                                    {puntosZona.map(punto => (
                                                        <li key={punto.id} className="punto-atencion">
                                                            <button
                                                                type="button"
                                                                className="boton-punto-atencion"
                                                                onClick={() => seleccionarPunto(punto)}
                                                                aria-pressed={puntoSeleccionado === punto.id}
                                                            >
                                                                <strong>{punto.nombre}:</strong>{' '}
                                                                <span className="texto-direccion">{punto.referencia}</span>
                                                            </button>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <address className="info-contacto-detalle">
                                                <Link to="/productos" className="enlace-azul">Realizar pedido online</Link>
                                                <span className="texto-naranja fw-bold">Call Center: 800 20 9000</span>
                                                <span className="texto-rojo fw-bold">Emergencia: 800 50 9111</span>
                                            </address>

                                            <button type="button" className="btn-atras" onClick={regresarListado}>
                                                &lt; Ir atrás
                                            </button>
                                        </div>
                                    </article>
                                </section>
                            )}
                        </Col>
                    </Row>
                </Container>
            </section>
        </>
    )
}

export default SucursalesContenido
