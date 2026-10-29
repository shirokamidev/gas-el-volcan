import { puntosVolcan } from './sucursalesData'

export const etapasDespacho = ['Pedido recibido', 'Preparando pedido', 'En camino', 'Entregado']
export const duracionRecorrido = 300000

// Ubicaciones aproximadas de los sectores de entrega
const sectoresEntrega = {
    chillan: [-36.6164, -72.1050],
    'chillan-viejo': [-36.6334, -72.1303],
    bulnes: [-36.7442, -72.2985],
    pinto: [-36.7047, -71.8898],
    concepcion: [-36.8088, -73.0415],
    talcahuano: [-36.7251, -73.1168],
    'los-angeles': [-37.4791, -72.3367]
}

function distanciaCuadrada(origen, destino) {
    const latitud = origen[0] - destino[0]
    const longitud = (origen[1] - destino[1]) * 0.8
    return latitud * latitud + longitud * longitud
}

// El origen más cercano se selecciona entre puntos de atención de la región
export function obtenerExtremosRecorrido(comuna, region) {
    const regionesDisponibles = ['nuble', 'biobio']
    if (!regionesDisponibles.includes(region)) {
        throw new Error('La región de despacho no está disponible')
    }
    let destino = sectoresEntrega[comuna]
    if (!destino && region === 'biobio') destino = sectoresEntrega.concepcion
    if (!destino) destino = sectoresEntrega.chillan

    let candidatos = puntosVolcan.filter(punto => punto.region === region)
    if (candidatos.length === 0) candidatos = puntosVolcan
    const masCercano = [...candidatos].sort((primerPunto, segundoPunto) => {
        return distanciaCuadrada(primerPunto.posicion, destino) - distanciaCuadrada(segundoPunto.posicion, destino)
    })[0]
    return {
        origen: masCercano.posicion,
        destino,
        nombrePunto: masCercano.nombre
    }
}

// Consulta las calles del recorrido mediante el servicio de rutas
export async function solicitarRutaPorCalles(origen, destino, signal) {
    const salida = `${origen[1]},${origen[0]}`
    const llegada = `${destino[1]},${destino[0]}`
    const url = `https://router.project-osrm.org/route/v1/driving/${salida};${llegada}?overview=full&geometries=geojson&steps=false`
    const respuesta = await fetch(url, { signal })
    if (!respuesta.ok) throw new Error('Servicio de rutas temporalmente no disponible')
    const datos = await respuesta.json()
    if (datos.code !== 'Ok' || !datos.routes || !datos.routes.length) {
        throw new Error('No se encontró un trayecto por calles')
    }
    const coordenadas = datos.routes[0].geometry.coordinates
    if (!Array.isArray(coordenadas) || coordenadas.length < 2) {
        throw new Error('El recorrido no contiene suficientes puntos')
    }
    return coordenadas.map(punto => [punto[1], punto[0]])
}
