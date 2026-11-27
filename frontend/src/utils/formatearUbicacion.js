import { regionesVolcan, diccionarioComunas } from '../services/sucursalesApi'

// Los select y la persistencia mantienen los códigos originales.
// El texto que ve el cliente utiliza los nombres oficiales del diccionario.
function claveUbicacion(valor) {
    return String(valor || '').trim().toLocaleLowerCase('es-CL')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[\s_]+/g, '-')
}

function nombreLegible(valor) {
    return String(valor || '').trim().toLocaleLowerCase('es-CL')
        .replace(/(^|[\s-])([a-záéíóúüñ])/g, (texto, separador, letra) => separador + letra.toLocaleUpperCase('es-CL'))
}

export function mostrarRegion(valor) {
    const clave = claveUbicacion(valor)
    const registro = regionesVolcan.find(item => claveUbicacion(item.valor) === clave || claveUbicacion(item.texto) === clave)
    if (registro) return registro.texto
    return nombreLegible(valor)
}

export function mostrarComuna(region, valor) {
    const clave = claveUbicacion(valor)
    const disponibles = diccionarioComunas[claveUbicacion(region)] || []
    const comuna = disponibles.find(item => claveUbicacion(item.valor) === clave || claveUbicacion(item.texto) === clave)
    if (comuna) return comuna.texto
    for (const comunas of Object.values(diccionarioComunas)) {
        const encontrada = comunas.find(item => claveUbicacion(item.valor) === clave || claveUbicacion(item.texto) === clave)
        if (encontrada) return encontrada.texto
    }
    return nombreLegible(valor)
}
