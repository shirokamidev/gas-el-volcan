import { establecerDatos as establecerOfertas } from './ofertasApi'

// Identifica el servicio responsable de cada solicitud de consulta
const rutasServicios = {
    productos: 'catalogo', categorias: 'catalogo', ofertas: 'ofertas',
    logistica: 'logistica', contenidos: 'contenido', pedidos: 'venta',
    carritos: 'carrito', pagos: 'pago', accesos: 'acceso', contactos: 'contacto'
}

export let fallosServicios = {}

// Registra únicamente el servicio que no pudo responder
export function registrarFallo(ruta, error) {
    let servicio = rutasServicios[ruta.split('/')[1].split('?')[0]]
    if (ruta.startsWith('/accesos/usuarios')) {
        servicio = 'usuarios'
    }
    if (!servicio || fallosServicios[servicio]) {
        return
    }
    if (servicio === 'ofertas') {
        establecerOfertas([])
    }
    let mensaje = `Solicitud: ${ruta}`
    if (error.estado) {
        mensaje += ` (HTTP ${error.estado})`
    }
    fallosServicios = { ...fallosServicios, [servicio]: mensaje }
    window.dispatchEvent(new Event('estado-servicios'))
}

// Restablece el registro al comenzar una nueva carga
export function limpiarFallos() {
    fallosServicios = {}
}
