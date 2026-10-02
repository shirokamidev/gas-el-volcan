// Comprueba si quedan veinte unidades o menos de un producto
export function tieneStockBajo(stock) {
    return typeof stock === 'number' && Number.isFinite(stock) && stock > 0 && stock <= 20
}
