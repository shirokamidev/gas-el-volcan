// Validaciones compartidas de campos obligatorios y correo

// Comprueba que el valor ingresado contenga información
export function validarRequerido(valor) {
    return valor !== undefined && valor !== null && valor.toString().replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').trim() !== ''
}

// Comprueba que el correo tenga un formato válido
export function validarCorreo(correo) {
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (typeof correo !== 'string') return false
    const limpio = correo.trim()
    if (!patron.test(limpio)) return false
    const partes = limpio.split('@')
    if (partes.length !== 2) return false
    if (partes[0].startsWith('.') || partes[0].endsWith('.')) return false
    if (partes[0].includes('..') || partes[1].includes('..')) return false
    if (partes[1].split('.').some(parte => !parte || parte.startsWith('-') || parte.endsWith('-'))) return false
    return true
}
