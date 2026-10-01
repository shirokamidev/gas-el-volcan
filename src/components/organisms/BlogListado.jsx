import { CalendarDays, UserRound, CircleArrowRight, Search, SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from 'react-bootstrap'

// Filtros y listado de noticias
function BlogListado({ busqueda, setBusqueda, categoria, setCategoria, fecha, setFecha, noticias, anios = ["2026", "2025"], hayFiltros, buscar, limpiar }) {
    let noticiasVisibles = []
    if (Array.isArray(noticias)) noticiasVisibles = noticias.filter(Boolean)
    let tituloListado = 'Últimos blogs'
    if (hayFiltros) tituloListado = 'Resultados de búsqueda'

    return (
        <main className="pagina-blogs">
            <header className="hero-blogs">
                <h1>Blogs y Noticias</h1>
                <p className="bajada-blogs">Conoce las novedades, recomendaciones de seguridad y consejos para tu hogar.</p>
            </header>
            <Container fluid className="contenedor">
                <section id="filtros-blogs" className="seccion-filtros-blogs">
                    <form className="barra-filtros" onSubmit={buscar}>
                        <div className="grupo-filtro">
                            <label htmlFor="buscar-blog">Buscar blog</label>
                            <div className="caja-buscador">
                                <input
                                    id="buscar-blog"
                                    type="search"
                                    value={busqueda}
                                    onChange={evento => setBusqueda(evento.target.value)}
                                    placeholder="Buscar..."
                                />
                                <button type="submit" className="boton-lupa" aria-label="Buscar blogs" title="Buscar">
                                    <Search size={19} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        <div className="grupo-filtro">
                            <label htmlFor="categoria-blog">Categoría</label>
                            <select id="categoria-blog" value={categoria} onChange={evento => setCategoria(evento.target.value)}>
                                <option value="todos">Todas las categorías</option>
                                <option value="negocio">Nuestro Negocio</option>
                                <option value="comunidad">Comunidad</option>
                            </select>
                        </div>
                        <div className="grupo-filtro">
                            <label htmlFor="fecha-blog">Año</label>
                            <select id="fecha-blog" value={fecha} onChange={evento => setFecha(evento.target.value)}>
                                <option value="todos">Todas las fechas</option>
                                {anios.map(anio => <option key={anio} value={anio}>{anio}</option>)}
                            </select>
                        </div>
                        <div className="acciones-filtros-blog">
                            <button className="boton boton-naranja" type="submit">FILTRAR</button>
                        </div>
                    </form>
                </section>
                <section className="seccion-resultados-blogs" aria-labelledby="titulo-listado-blogs">
                    <div className="encabezado-resultados-blogs">
                        <h2 id="titulo-listado-blogs" className="titulo-listado-blogs">
                            {tituloListado}
                        </h2>
                        {hayFiltros && (
                            <button type="button" className="restablecer-filtros-blog" onClick={limpiar}>
                                Restablecer filtros
                            </button>
                        )}
                    </div>
                    {noticiasVisibles.length === 0 && (
                        <div className="estado-vacio-blogs" role="status">
                            <SearchX size={32} aria-hidden="true" />
                            <p>No se encontraron blogs con los filtros seleccionados.</p>
                            <span>Prueba con otra categoría, año o término de búsqueda.</span>
                        </div>
                    )}
                    <div className="grilla-blogs">
                        {noticiasVisibles.map(noticia => (
                            <article className="tarjeta-blog" key={noticia.id}>
                                <Link className="blog-enlace-img" to={`/blogs/${noticia.id}`}><img className="blog-img" src={noticia.imagen} alt={noticia.titulo} loading="lazy" /></Link>
                                <div className="blog-cuerpo">
                                    <div className="blog-meta">
                                        <time className="meta-item"><CalendarDays size={14} aria-hidden="true" /> {noticia.fechaPublicacion}</time>
                                        <span className="meta-item"><UserRound size={14} aria-hidden="true" /> {noticia.nombreCategoria}</span>
                                    </div>
                                    <h3 className="blog-titulo">{noticia.titulo}</h3>
                                    <p className="blog-resumen">{noticia.resumen}</p>
                                    <Link className="blog-enlace-leer" to={`/blogs/${noticia.id}`}>Seguir leyendo <CircleArrowRight size={18} aria-hidden="true" /></Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </Container>
        </main>
    )
}

export default BlogListado
