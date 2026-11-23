import { solicitar } from './api'

let carritoInicial = []

// Recupera el carrito desde la API REST
export async function iniciarCarrito() {
    carritoInicial = await solicitar('/carritos')
}

// Entrega los productos del carrito en memoria
export function cargarCarrito() {
    return [...carritoInicial]
}

// Actualiza las cantidades del carrito en el servidor
export async function guardarCarrito(carrito) {
    carritoInicial = await solicitar('/carritos', 'PUT', carrito.map(item => ({ id: item.id, cantidad: item.cantidad })))
    return carritoInicial
}

// Limpia el carrito de memoria sin eliminar el identificador persistido
export function limpiarCarritoServidor() {
    carritoInicial = []
}
