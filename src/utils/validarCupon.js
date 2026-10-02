// Validación de descuentos mediante cupones

// Valida el código de descuento y retorna el porcentaje correspondiente
export function validarCupon(codigo) {
    let cuponLimpio = ''
    if (typeof codigo === 'string') cuponLimpio = codigo.trim().toUpperCase()

    if (cuponLimpio === 'VOLCAN15') {
        return { valido: true, descuento: 0.15, mensaje: 'Cupón del 15% aplicado.' }
    }

    return { valido: false, descuento: 0, mensaje: 'Cupón inválido.' }
}
