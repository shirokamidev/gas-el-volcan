// Recupera el carrito guardado y mantiene las comprobaciones existentes
export function cargarCarrito() {
    try {
        const carritoGuardado = localStorage.getItem('carritoVolcan')
        if (carritoGuardado) {
            const dataParseada = JSON.parse(carritoGuardado)
            if (Array.isArray(dataParseada)) {
                return dataParseada.filter(item => item && Number.isSafeInteger(item.cantidad) && item.cantidad > 0 && Number.isFinite(Number(item.precioResidencial)) && Number(item.precioResidencial) > 0)
            }
        }
    } catch (error) {
        console.warn('No se pudo cargar el carrito desde localStorage:', error)
    }
    return []
}

// Guarda el carrito con la misma clave utilizada en el navegador
export function guardarCarrito(carrito) {
    try {
        localStorage.setItem('carritoVolcan', JSON.stringify(carrito))
    } catch (error) {
        console.warn('No se pudo guardar el carrito en localStorage:', error)
    }
}
