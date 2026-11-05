// Los RUT almacenados se comparan sin separadores, respetando el dígito verificador.
export function normalizarRut(valor) {
    return String(valor || '').replace(/[.\s-]/g, '').toUpperCase()
}

// La entrada en todos los formularios usa un mismo formato y reglas chilenas.
export function validarRutConsulta(valor) {
    const rut = String(valor || '').trim().toUpperCase()
    if (!rut) return 'El RUT es obligatorio.'
    if (/[.\-\s]/.test(rut)) return 'Ingresa el RUT sin puntos, espacios ni guion.'
    if (/[^0-9K]/.test(rut)) return 'El RUT solo permite números y la letra K al final.'
    if (rut.slice(0, -1).includes('K')) return 'La letra K solo puede estar al final del RUT.'
    if (!/^\d{7,8}[0-9K]$/.test(rut)) return 'El RUT debe tener 7 u 8 números y su dígito verificador.'

    let suma = 0
    let factor = 2
    for (const digito of rut.slice(0, -1).split('').reverse()) {
        suma += Number(digito) * factor
        factor += 1
        if (factor > 7) factor = 2
    }
    const calculo = 11 - (suma % 11)
    let verificador = String(calculo)
    if (calculo === 11) verificador = '0'
    if (calculo === 10) verificador = 'K'
    if (rut[rut.length - 1] !== verificador) return 'El dígito verificador del RUT no es válido.'
    return ''
}

export function validarNumeroPedido(valor) {
    const numero = String(valor || '').trim().toUpperCase()
    if (!numero) return 'El número de pedido es obligatorio.'
    if (!/^GV-\d{4,6}-\d{4,6}$/.test(numero)) {
        return 'Ingresa un número de pedido con el formato GV-123456-789123.'
    }
    return ''
}
