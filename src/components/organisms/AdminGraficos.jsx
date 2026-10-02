// Presenta las existencias por categoría y la disponibilidad del inventario
function AdminGraficos({ categorias, disponibilidad }) {
    const maximo = Math.max(0, ...categorias.map(categoria => categoria.cantidad))
    const intervalo = Math.max(1, Math.ceil(maximo / 4))
    const escala = intervalo * 4
    const total = disponibilidad.reduce((suma, estado) => suma + estado.cantidad, 0)
    const sectores = []
    let inicio = 0

    // Calcula las proporciones y posiciones del gráfico circular
    for (const estado of disponibilidad) {
        if (total > 0 && estado.cantidad > 0) {
            const porcentaje = estado.cantidad / total * 100
            const angulo = (inicio + porcentaje / 2) * Math.PI / 50
            sectores.push({
                ...estado,
                porcentaje,
                inicio,
                fin: inicio + porcentaje,
                izquierda: 50 + 30 * Math.sin(angulo),
                arriba: 50 - 30 * Math.cos(angulo)
            })
            inicio += porcentaje
        }
    }
    const fondo = sectores.map(sector => `${sector.color} ${sector.inicio}% ${sector.fin}%`).join(', ')

    return (
        <section className="admin-paneles admin-graficos" aria-label="Gráficos de inventario">
            <article className="admin-tarjeta">
                <h2>Unidades por categoría</h2>
                <p>Cantidad de unidades disponibles en el inventario.</p>
                {categorias.length === 0 && <p>No hay datos de categorías disponibles.</p>}
                {categorias.length > 0 && (
                    <div className="admin-grafico-barras" role="group" aria-label="Unidades por categoría">
                        <div className="admin-grafico-eje" aria-hidden="true">
                            {[4, 3, 2, 1, 0].map(marca => <span key={marca}>{marca * intervalo}</span>)}
                        </div>
                        <div className="admin-grafico-area">
                            <div className="admin-grafico-lineas" aria-hidden="true">
                                {[4, 3, 2, 1, 0].map(marca => <span key={marca} />)}
                            </div>
                            <div className="admin-grafico-columnas">
                                {categorias.map(categoria => (
                                    <div className="admin-grafico-columna" key={categoria.id}>
                                        <div className="admin-grafico-altura">
                                            <div className="admin-grafico-barra" style={{ height: `${categoria.cantidad / escala * 100}%` }}>
                                                <strong>{categoria.cantidad}</strong>
                                            </div>
                                        </div>
                                        <span className="admin-grafico-etiqueta">{categoria.nombre}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </article>
            <article className="admin-tarjeta">
                <h2>Disponibilidad de productos</h2>
                <p>Distribución de productos según su nivel de stock.</p>
                {total === 0 && <p>No hay datos de inventario disponibles.</p>}
                {total > 0 && (
                    <div className="admin-grafico-distribucion">
                        <div className="admin-grafico-circular" role="img" aria-label="Distribución de productos por disponibilidad" style={{ background: `conic-gradient(${fondo})` }}>
                            {sectores.filter(sector => sector.porcentaje >= 12).map(sector => (
                                <strong key={sector.nombre} style={{ left: `${sector.izquierda}%`, top: `${sector.arriba}%` }}>{sector.porcentaje.toFixed(1)}%</strong>
                            ))}
                        </div>
                        <ul className="admin-grafico-leyenda">
                            {disponibilidad.map(estado => (
                                <li key={estado.nombre}>
                                    <span className="admin-grafico-muestra" style={{ backgroundColor: estado.color }} aria-hidden="true" />
                                    <span>{estado.nombre}</span>
                                    <strong>{estado.cantidad} ({(estado.cantidad / total * 100).toFixed(1)}%)</strong>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </article>
        </section>
    )
}

export default AdminGraficos
