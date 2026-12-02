// Configuración de venta recuperada desde los microservicios
export let etapasDespacho = []
export let duracionRecorrido = 0
export let costoDespacho = 0
export let codigoCupon = ''
export let porcentajeCupon = 0
export let metodosPago = []

// Actualiza la configuración con la respuesta de ms-venta
export function establecerVenta(datos) {
    etapasDespacho = datos.etapasDespacho
    duracionRecorrido = datos.duracionRecorrido
    costoDespacho = datos.costoDespacho
    codigoCupon = datos.codigoCupon
    porcentajeCupon = datos.porcentajeCupon
}

// Actualiza los medios de pago con la respuesta de ms-pago
export function establecerMetodosPago(datos) {
    metodosPago = datos
}
