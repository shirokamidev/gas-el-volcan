import ordenes from './ordenesApi'
import { solicitar } from './api'

// Obtiene los pedidos consultados desde la API
export function cargarOrdenes() {
    return [...ordenes]
}

// Consulta el seguimiento de un pedido
export async function consultarOrden(numero, rut) {
    try {
        return await solicitar('/pedidos/rastreo', 'POST', { numero, rut })
    } catch (error) {
        return null
    }
}
