// Información geográfica recuperada del backend.
export let regionesVolcan = []
export let diccionarioComunas = {}
export let zonasVolcan = []
export let zonaPorComuna = {}
export let puntosVolcan = []
export let centroMapaVolcan = []

// Actualiza la cobertura y las sucursales recibidas
export function establecerSucursales(datos) {
    regionesVolcan = datos.regionesVolcan
    diccionarioComunas = datos.diccionarioComunas
    zonasVolcan = datos.zonasVolcan
    zonaPorComuna = datos.zonaPorComuna
    puntosVolcan = datos.puntosVolcan
    centroMapaVolcan = datos.centroMapaVolcan
}

// Normaliza el texto ingresado para buscar con o sin tildes
const normalizarBusqueda = (texto) => String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

// Prepara la dirección para buscar con o sin el tipo de calle
const normalizarDireccion = (texto) => normalizarBusqueda(texto)
    .replace(/[.,#]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(calle|pasaje|avenida|avda|av|pje)\s+/, '')
    .trim()

// Relaciona una comuna, zona o dirección escrita con su punto de atención
export const resolverBusquedaVolcan = (texto) => {
    const busqueda = normalizarBusqueda(texto).replace(/-/g, ' ')
    if (!busqueda) {
        return null
    }
    const nombresComunas = Object.values(diccionarioComunas).flat().map(comuna => normalizarBusqueda(comuna.texto))
    const comunasEncontradas = nombresComunas.filter(comuna => new RegExp(`(^|\\s)${comuna}(\\s|$)`).test(busqueda))
    // Descarta coincidencias que son parte de un nombre de comuna más largo
    const comunasDistintas = comunasEncontradas.filter(nombre => {
        return !comunasEncontradas.some(otra => otra !== nombre && otra.includes(nombre))
    })
    if (comunasDistintas.length > 1) {
        return null
    }

    // Busca primero las direcciones exactas para evitar confundirlas con una comuna
    const direccionBuscada = normalizarDireccion(texto)
    const puntoPorDireccion = puntosVolcan.find(punto => {
        const [calle, localidad = ''] = punto.referencia.split(',')
        const direccionCompleta = normalizarDireccion(calle)
        const direccionSinNumero = direccionCompleta.replace(/\s+\d+$/, '')
        const comunaDireccion = normalizarDireccion(localidad)

        const formasAceptadas = [
            direccionCompleta,
            `${direccionCompleta} ${comunaDireccion}`.trim(),
            direccionSinNumero,
            `${direccionSinNumero} ${comunaDireccion}`.trim()
        ]

        return formasAceptadas.includes(direccionBuscada)
    })

    if (puntoPorDireccion) {
        return {
            region: puntoPorDireccion.region,
            comuna: puntoPorDireccion.comuna,
            zonaId: puntoPorDireccion.zonaId,
            puntoId: puntoPorDireccion.id
        }
    }

    // Evita asignar un local diferente cuando la numeración no existe
    if (/\d/.test(direccionBuscada)) {
        return null
    }

    // Busca la comuna más específica entre las comunas recibidas de la API
    const comunas = Object.values(diccionarioComunas).flat()
    const comuna = comunas.find(item => comunasDistintas.includes(normalizarBusqueda(item.texto)))

    // Busca también por nombre de sucursal o zona de despacho
    const puntoPorNombre = puntosVolcan.find(item => normalizarBusqueda(item.nombre) === busqueda)
    if (puntoPorNombre) {
        return { region: puntoPorNombre.region, comuna: puntoPorNombre.comuna, zonaId: puntoPorNombre.zonaId, puntoId: puntoPorNombre.id }
    }

    const zona = zonasVolcan.find(item => {
        const nombre = normalizarBusqueda(item.nombre)
        return nombre === busqueda || nombre.replace('zona ', '') === busqueda
    })

    let punto
    if (zona) {
        punto = puntosVolcan.find(item => item.zonaId === zona.id)
    } else if (comuna) {
        punto = puntosVolcan.find(item => item.comuna === comuna.texto && item.zonaId === zonaPorComuna[comuna.valor])
    } else {
        const region = regionesVolcan.find(item => normalizarBusqueda(item.texto).replace('region de ', '').replace('region del ', '') === busqueda || normalizarBusqueda(item.texto) === busqueda)
        if (region) {
            punto = puntosVolcan.find(item => item.region === region.valor)
        }
    }

    if (!punto) {
        return null
    }

    return { region: punto.region, comuna: punto.comuna, zonaId: punto.zonaId, puntoId: punto.id }
}
