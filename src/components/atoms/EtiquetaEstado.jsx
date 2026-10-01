// Un mismo indicador para seguimiento, historial y administración
function EtiquetaEstado({ estado }) {
    const estadoNormalizado = String(estado || '').trim().toLowerCase()
    let clase = 'estado-pedido estado-pedido--desconocido'
    if (estadoNormalizado === 'pedido recibido' || estadoNormalizado === 'preparando pedido' || estadoNormalizado === 'en preparación') {
        clase = 'estado-pedido estado-pedido--proceso'
    }
    if (estadoNormalizado === 'entregado') clase = 'estado-pedido estado-pedido--entregado'
    if (estadoNormalizado === 'en camino') clase = 'estado-pedido estado-pedido--camino'
    if (estadoNormalizado === 'cancelado') clase = 'estado-pedido estado-pedido--cancelado'
    return <span className={clase}>{estado}</span>
}
export default EtiquetaEstado
