import { Link } from 'react-router-dom'

// Indicadores del inventario recibidos desde el container
function AdminResumen({ cifras, alertas }) {
    return (
        <>
            <section className="admin-cifras" aria-label="Resumen de inventario">
                {cifras.map(item => (
                    <article className="admin-cifra" key={item.texto}>
                        <span>{item.texto}</span>
                        <strong>{item.valor}</strong>
                    </article>
                ))}
            </section>
            <section className="admin-paneles admin-resumen-paneles">
                <article className="admin-tarjeta">
                    <div className="admin-encabezado-tarjeta">
                        <h2>Productos que necesitan atención</h2>
                        <Link to="/admin/productos/criticos">Ver productos críticos →</Link>
                    </div>
                    {alertas.length === 0 && (
                        <p>No hay productos en estado crítico.</p>
                    )}
                    {alertas.map(item => (
                        <div className="admin-lista-resumen" key={item.id}>
                            <span>{item.nombre}</span>
                            <strong className="texto-peligro">{item.disponibilidad}</strong>
                        </div>
                    ))}
                </article>
                <article className="admin-tarjeta">
                    <h2>Catálogo de productos</h2>
                    <p>Gestiona los artículos disponibles en la tienda.</p>
                    <div className="admin-accesos-rapidos">
                        <Link className="boton boton-naranja admin-acceso-rapido" to="/admin/productos/nuevo">
                            CREAR PRODUCTO
                        </Link>
                        <Link className="admin-acceso-rapido admin-acceso-secundario" to="/admin/categorias">Gestionar categorías</Link>
                        <Link className="admin-acceso-rapido admin-acceso-secundario" to="/admin/reportes">Ver reportes</Link>
                    </div>
                </article>
            </section>
        </>
    )
}

export default AdminResumen
