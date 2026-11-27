import { diccionarioComunas, puntosVolcan } from './sucursalesApi'
export { etapasDespacho, duracionRecorrido } from './ventaApi'

// Calcula la distancia aproximada entre dos ubicaciones recibidas de la API
function distanciaCuadrada(origen, destino) {
    const latitud = origen[0] - destino[0]
    const longitud = (origen[1] - destino[1]) * 0.8
    return latitud * latitud + longitud * longitud
}

// Selecciona la sucursal más cercana a la comuna registrada en el backend
export function obtenerExtremosRecorrido(comuna, region) {
    const comunas = diccionarioComunas[region]
    if (!comunas) {
        throw new Error('La región de despacho no está disponible')
    }

    const registro = comunas.find(item => item.valor === comuna)
    if (!registro || !registro.posicion) {
        throw new Error('La comuna de despacho no está disponible')
    }

    const destino = registro.posicion
    const candidatos = puntosVolcan.filter(punto => punto.region === region)
    if (candidatos.length === 0) {
        throw new Error('No hay sucursales disponibles en esta región')
    }

    let masCercano = candidatos[0]
    for (const punto of candidatos) {
        if (distanciaCuadrada(punto.posicion, destino) < distanciaCuadrada(masCercano.posicion, destino)) {
            masCercano = punto
        }
    }

    return {
        origen: masCercano.posicion,
        destino,
        nombrePunto: masCercano.nombre
    }
}

// Consulta el servicio externo de rutas por calles
export async function solicitarRutaPorCalles(origen, destino, signal) {
    const salida = `${origen[1]},${origen[0]}`
    const llegada = `${destino[1]},${destino[0]}`
    const url = `https://router.project-osrm.org/route/v1/driving/${salida};${llegada}?overview=full&geometries=geojson&steps=false`
    let respuesta

    try {
        respuesta = await fetch(url, { signal })
    } catch (error) {
        if (error.name === 'AbortError') {
            throw error
        }
        throw new Error('Servicio de rutas temporalmente no disponible')
    }

    if (!respuesta.ok) {
        throw new Error('Servicio de rutas temporalmente no disponible')
    }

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
