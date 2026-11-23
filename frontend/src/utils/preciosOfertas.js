import ofertasData from '../services/ofertasApi'

// Obtiene el descuento activo para un producto del catálogo
export function buscarOferta(productoId) {
    return ofertasData.find(oferta => oferta.productoId === Number(productoId)) || null
}

export function obtenerPrecioVenta(producto) {
    const precio = Number(producto.precioResidencial)
    if (!Number.isFinite(precio) || precio < 0) return 0
    const oferta = buscarOferta(producto.id)
    if (!oferta) return precio
    return Math.max(0, Math.round(precio * (100 - oferta.porcentaje) / 100))
}
