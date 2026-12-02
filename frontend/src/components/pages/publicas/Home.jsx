import useEstadoServicios from '../../../hooks/useEstadoServicios'
import ServicioNoDisponible from '../../molecules/ServicioNoDisponible'
import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import TarjetaProducto from '../../../containers/TarjetaProductoContainer'
import { useProductos } from '../../../context/ProductosContext'
import { resolverBusquedaVolcan } from '../../../services/sucursalesApi'
import BuscadorSucursales from '../../molecules/BuscadorSucursales'

import '../../../assets/css/pages/home.css'

// Contenido de la página de Inicio
const Home = () => {
    const { productos } = useProductos()
    const fallos = useEstadoServicios()
    const [busqueda, setBusqueda] = useState('')
    const navegar = useNavigate()

    // Selección aleatoria de cuatro productos destacados al ingresar a Inicio
    const [productosDestacados] = useState(() => {
        const productosMezclados = productos.filter(Boolean)

        for (let indice = productosMezclados.length - 1; indice > 0; indice--) {
            const indiceAleatorio = Math.floor(Math.random() * (indice + 1))
            const productoTemporal = productosMezclados[indice]

            productosMezclados[indice] = productosMezclados[indiceAleatorio]
            productosMezclados[indiceAleatorio] = productoTemporal
        }

        return productosMezclados.slice(0, 4)
    })

    // Validación del buscador de puntos de atención desde la portada
    const buscarSucursal = (evento) => {
        evento.preventDefault()

        const texto = busqueda.trim()
        if (!texto) {
            window.alert('Por favor ingresa una comuna o zona para buscar.')
            return
        }

        if (!resolverBusquedaVolcan(texto)) {
            window.alert('Actualmente no contamos con Punto Volcán para esta búsqueda.')
            return
        }

        // En celular y tableta aparece primero la ficha de atención
        let anclaDestino = '#detalle-sucursal'
        if (window.innerWidth >= 992) {
            anclaDestino = '#seccion-mapa-directorio'
        }

        navegar(`/sucursales?buscar=${encodeURIComponent(texto)}${anclaDestino}`)
    }

    return (
        <>
            {/* Portada principal */}
            <section className="seccion-hero">
                <div className="hero-fondo">
                    <div className="hero-contenido contenedor">
                        <h2 className="hero-titulo">¡Bienvenido a Gas El Volcán!</h2>
                        <p className="hero-bajada limite-ancho">Llevando la energía que tu hogar necesita, con seguridad y rapidez en cada entrega.</p>
                    </div>
                </div>

                {/* Buscador de sucursales de la portada */}
                <div className="contenedor-tarjeta-hero">
                    <article className="tarjeta-hero limite-ancho">
                        <div className="tarjeta-cabecera">
                            <h1>
                                <span className="texto-bloque">Gas confiable a tu puerta.</span>
                                <span className="texto-bloque">Pide fácil y rápido.</span>
                            </h1>
                        </div>

                        <div className="tarjeta-cuerpo">
                            {fallos.logistica && <p role="alert" className="small text-secondary">El buscador de sucursales no está disponible temporalmente.</p>}
                            {!fallos.logistica && <BuscadorSucursales
                                busqueda={busqueda}
                                onCambiarBusqueda={setBusqueda}
                                buscarSucursal={buscarSucursal}
                            />}
                            <div className="botones-hero">
                                <Link to="/productos" className="boton boton-blanco">HACER PEDIDO RÁPIDO</Link>
                                <Link to="/rastreo" className="boton boton-naranja">RASTREAR PEDIDO</Link>
                            </div>
                        </div>
                    </article>
                </div>

                <div className="separador-gris" aria-hidden="true"></div>
            </section>

            {/* Listado de productos destacados */}
            <Container fluid className="contenedor seccion-productos">
                <h2>Nuestros Productos Destacados</h2>

                {fallos.catalogo && <ServicioNoDisponible mensaje={fallos.catalogo} />}
                {!fallos.catalogo && <Row className="grilla-productos g-4 mb-5">
                    {productosDestacados.map((producto) => (
                        <Col xs={12} md={6} lg={3} key={producto.id}>
                            <TarjetaProducto producto={producto} />
                        </Col>
                    ))}
                </Row>}

                <Link to="/productos" className="boton boton-borde-oscuro boton-redondeado">VER MÁS PRODUCTOS</Link>
            </Container>

            {/* Exhibidor promocional general e informativo */}
            <section className="seccion-noticias">
                <div className="noticias-fondo">
                    <div className="relativo contenedor-interno-noticias">
                        <h2>CONSEJOS PARA EL SUBSIDIO DE GAS Y AHORRO EN EL HOGAR</h2>

                        <Row className="grilla-promociones mx-0 g-0">
                            <Col xs={12} md={6} className="promocion-item promo-borde">
                                <h1 className="texto-blanco"><strong>15%</strong></h1>
                                <p>de descuento pagando con tarjetas asociadas en tu primera compra.</p>
                            </Col>
                            <Col xs={12} md={6} className="promocion-item promo-espacio">
                                <h1 className="texto-blanco"><strong>84%</strong></h1>
                                <p>de las familias de Chile, eligen gas licuado para su calefacción.</p>
                            </Col>
                        </Row>

                        <Link to="/blogs" className="boton boton-borde-blanco boton-redondeado">CONOCE MÁS NOTICIAS Y CONSEJOS</Link>

                        <small className="noticia-fuente">Fuente: Ministerio de Energía, Gobierno de Chile, 2026.</small>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home
