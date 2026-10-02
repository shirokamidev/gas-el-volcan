import { Row, Col } from 'react-bootstrap'
import { Printer, SlidersHorizontal, X } from 'lucide-react'

// Presentación de filtros, resultados y tarjetas del catálogo
function CatalogoContenido({
    categorias,
    categoriaSeleccionada,
    categoriaAplicada,
    terminoBusqueda,
    busquedaActiva,
    filtrosMovilVisible,
    productosFiltrados,
    setTerminoBusqueda,
    setFiltrosMovilVisible,
    handleBuscar,
    handleRestablecer,
    handleSeleccionarCategoria,
    handleCerrarFiltros,
    handleMostrarResultados,
    handleImprimir,
    TarjetaProducto
}) {
    function obtenerEtiquetaCategoria(categoria) {
        if (categoria.valor === '1') return 'Cilindros'
        return categoria.label
    }

    let indicePanel = -1
    if (filtrosMovilVisible) indicePanel = 0
    const categoriaActual = categorias.find(categoria => categoria.valor === categoriaAplicada)
    const categoriaInvalida = Boolean(categoriaAplicada && categoriaAplicada !== 'todos' && !categoriaActual)

    return (
        <div className="pagina-productos">
            {/* Portada principal del catálogo */}
            <section className="hero-catalogo">
                <div className="contenedor hero-catalogo-contenido">
                    <h1>Catálogo de Productos</h1>
                    <p className="bajada-hero">
                        Encuentra cilindros, reguladores y accesorios con la garantía y seguridad de Gas El Volcán.
                    </p>
                </div>
            </section>

            {/* Contenido principal y herramientas de productos */}
            <section className="seccion-catalogo-fondo">
                <div className="contenedor contenedor-catalogo-principal">
                    {/* Fondo oscuro para cerrar el panel en celulares y tablets */}
                    <button
                        type="button"
                        className={`overlay-filtros${filtrosMovilVisible && ' visible' || ''}`}
                        aria-label="Cerrar filtros"
                        tabIndex={indicePanel}
                        onClick={handleCerrarFiltros}
                    />

                    <div className="layout-catalogo">
                        {/* Panel lateral de categorías y filtros móviles */}
                        <aside
                            id="panel-filtros-catalogo"
                            className={`columna-filtros${filtrosMovilVisible && ' abierto' || ''}`}
                            aria-label="Filtros del catálogo"
                        >
                            <div className="cabecera-filtros-movil">
                                <h2 className="titulo-filtros-movil">
                                    <SlidersHorizontal size={22} aria-hidden="true" />
                                    Filtros
                                </h2>
                                <button
                                    type="button"
                                    className="boton-cerrar-filtros"
                                    aria-label="Cerrar filtros"
                                    onClick={handleCerrarFiltros}
                                >
                                    <X size={26} aria-hidden="true" />
                                </button>
                            </div>

                            <div className="bloque-filtro">
                                <h3 className="titulo-filtro">Categorías</h3>
                                <ul className="lista-categorias">
                                    {categorias.map(categoria => (
                                        <li key={categoria.id}>
                                            <button
                                                type="button"
                                                className={`item-categoria${categoriaSeleccionada === categoria.valor && ' activo' || ''}`}
                                                aria-pressed={categoriaSeleccionada === categoria.valor}
                                                onClick={() => handleSeleccionarCategoria(categoria.valor)}
                                            >
                                                {obtenerEtiquetaCategoria(categoria)}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Confirmación de filtros exclusiva para dispositivos móviles */}
                            <div className="acciones-filtros-movil">
                                <button
                                    type="button"
                                    className="boton boton-naranja boton-mostrar"
                                    onClick={handleMostrarResultados}
                                >
                                    Mostrar resultados
                                </button>
                            </div>
                        </aside>

                        {/* Resultados del catálogo y controles de búsqueda */}
                        <section className="columna-productos" aria-label="Productos del catálogo">
                            {categoriaInvalida && (
                                <p className="catalogo-aviso-categoria" role="alert">
                                    La categoría seleccionada ya no está disponible.
                                </p>
                            )}
                            <div id="herramientas-catalogo" className="herramientas-catalogo">
                                <div className="herramientas-acciones">
                                    <form onSubmit={handleBuscar} className="grupo-busqueda">
                                        {/* Acceso a los filtros junto al buscador en celulares y tablets */}
                                        <button
                                            type="button"
                                            className="boton-pildora-filtros"
                                            aria-label="Abrir filtros"
                                            aria-controls="panel-filtros-catalogo"
                                            aria-expanded={filtrosMovilVisible}
                                            onClick={() => setFiltrosMovilVisible(true)}
                                        >
                                            <SlidersHorizontal size={20} aria-hidden="true" />
                                        </button>

                                        <input
                                            type="search"
                                            placeholder="Buscar producto por nombre..."
                                            aria-label="Buscar productos"
                                            value={terminoBusqueda}
                                            onChange={evento => setTerminoBusqueda(evento.target.value)}
                                            className="input-busqueda"
                                        />
                                        <button type="submit" className="boton boton-naranja boton-buscador-accion">
                                            Buscar
                                        </button>
                                    </form>
                                </div>

                                <button
                                    type="button"
                                    className="boton boton-imprimir"
                                    onClick={handleImprimir}
                                >
                                    <Printer size={18} className="icono-impresion" aria-hidden="true" />
                                    Imprimir catálogo
                                </button>
                            </div>

                            {/* Conteo de resultados y restablecimiento de filtros */}
                            <div className="barra-resultados">
                                <p className="texto-resultados activo">
                                    Mostrando {productosFiltrados.length} resultado(s)
                                    {categoriaAplicada !== 'todos' && ` en ${categoriaActual && categoriaActual.label}`}
                                    {busquedaActiva && ` para "${busquedaActiva}"`}
                                </p>

                                {(categoriaAplicada !== 'todos' || busquedaActiva) && (
                                    <button
                                        type="button"
                                        className="restablecer-filtros"
                                        onClick={handleRestablecer}
                                    >
                                        <strong>Restablecer filtros</strong>
                                    </button>
                                )}
                            </div>

                            {/* Distribución responsiva del catálogo de productos */}
                            {productosFiltrados.length === 0 && (
                                <div className="mensaje-vacio-catalogo">
                                    <p className="m-0">
                                        No se encontraron productos que coincidan con los criterios seleccionados.
                                    </p>
                                </div>
                            )}
                            {productosFiltrados.length > 0 && (
                                <Row className="grilla-productos-catalogo g-4">
                                    {productosFiltrados.map(producto => (
                                        <Col xs={12} md={6} lg={4} key={producto.id}>
                                            <TarjetaProducto producto={producto} />
                                        </Col>
                                    ))}
                                </Row>
                            )}
                        </section>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default CatalogoContenido
