// Formato de precios chilenos utilizado en las tarjetas de productos
export function formatearPrecio(precio) {
    if (typeof precio !== 'number' || !Number.isFinite(precio) || precio < 0) return '0'
    return precio.toLocaleString('es-CL')
}
