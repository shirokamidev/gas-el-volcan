import { Link } from 'react-router-dom'
import TextoConFormato from '../atoms/TextoConFormato'
import { CalendarDays, Link2, MessageCircle, Mail, ArrowLeft } from 'lucide-react'

// Contenido y secciones de la noticia
function DetalleBlogContenido({ noticia, contenido, compartir }) {
    if (!noticia) {
        return <main className="contenedor seccion-fondo-gris py-5">
            <h1>Noticia no encontrada</h1>
            <Link to="/blogs" className="boton boton-naranja">VOLVER A BLOGS</Link>
        </main>
    }

    let contenidoVisible = []
    if (Array.isArray(contenido)) contenidoVisible = contenido.filter(Boolean)

    const anioPublicacion = noticia.fecha || noticia.fechaPublicacion.split(/[/-]/).pop()

    return <main className="pagina-detalle pagina-detalle-blog">
        <div className="contenedor">
            <nav className="ruta-navegacion" aria-label="Ruta de navegación">
                <span className="ruta-segmento"><Link to="/">Inicio</Link></span>
                <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to="/blogs">Blogs</Link></span>
                <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to={`/blogs?categoria=${noticia.categoria}#filtros-blogs`}>{noticia.nombreCategoria}</Link></span>
                <span className="ruta-segmento"><span className="ruta-separador" aria-hidden="true">›</span><Link to={`/blogs?categoria=${noticia.categoria}&fecha=${anioPublicacion}#filtros-blogs`}>{anioPublicacion}</Link></span>
                <span className="ruta-separador" aria-hidden="true">›</span><span aria-current="page">{noticia.titulo}</span>
            </nav>
            <article className="portada-blog">
                <img src={noticia.imagen} className="img-fondo" alt={noticia.titulo} />
                <div className="capa-oscura" />
                <div className="contenido-encima">
                    <span className="etiqueta-naranja">{noticia.nombreCategoria}</span>
                    <h1 className="titulo-blanco">{noticia.titulo}</h1>
                    <div className="meta-info">
                        <span>{noticia.nombreCategoria}</span>
                        <span className="separador">|</span>
                        <span className="fecha-icono"><CalendarDays size={14} aria-hidden="true" /><time>{noticia.fechaPublicacion}</time></span>
                    </div>
                </div>
            </article>
            <section className="cuerpo-texto">
                {contenidoVisible.map((bloque, indice) => {
                    if (bloque.tipo === 'h2') return <h2 key={indice}><strong><TextoConFormato texto={bloque.texto} fragmentos={bloque.fragmentos} /></strong></h2>
                    if (bloque.tipo === 'lista') {
                        return <ul key={indice}>
                            {bloque.items.map((texto, indiceTexto) => <li key={indiceTexto}>
                                <TextoConFormato texto={texto.texto} fragmentos={texto.fragmentos} />
                            </li>)}
                        </ul>
                    }
                    let claseParrafo = ''
                    if (indice === 0) claseParrafo = 'texto-intro'
                    return <p key={indice} className={claseParrafo}>
                        <TextoConFormato texto={bloque.texto} fragmentos={bloque.fragmentos} />
                    </p>
                })}
            </section>
            <div className="bloque-compartir">
                <span className="compartir-titulo">Comparte este blog en:</span>
                <div className="compartir-iconos">
                    <button type="button" className="compartir-icono" onClick={compartir} aria-label="Copiar enlace" title="Copiar enlace"><Link2 size={20} /></button>
                    <a href={`https://wa.me/?text=${encodeURIComponent(noticia.titulo + " " + window.location.href)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir en WhatsApp"><MessageCircle size={20} /></a>
                    <a href={`mailto:?subject=${encodeURIComponent(noticia.titulo)}&body=${encodeURIComponent(window.location.href)}`} aria-label="Compartir por correo"><Mail size={20} /></a>
                    <a href={`https://x.com/intent/tweet?text=${encodeURIComponent(noticia.titulo)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" aria-label="Compartir en X">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                    </a>
                </div>
            </div>
            <div className="volver-blogs-contenedor">
                <Link className="boton boton-azul volver-blogs" to="/blogs">
                    <ArrowLeft size={17} aria-hidden="true" />
                    <span>VOLVER A TODOS LOS BLOGS</span>
                </Link>
            </div>
        </div>
    </main>
}
export default DetalleBlogContenido
