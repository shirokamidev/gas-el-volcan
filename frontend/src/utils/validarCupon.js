// Validación de cupones según la configuración recibida de ms-venta
import { codigoCupon, porcentajeCupon } from '../services/ventaApi'

// Valida el código de descuento y retorna el porcentaje correspondiente
export function validarCupon(codigo) {
    let cuponLimpio = ''
    if (typeof codigo === 'string') cuponLimpio = codigo.trim().toUpperCase()

    if (cuponLimpio && cuponLimpio === codigoCupon && porcentajeCupon > 0) {
        return { valido: true, descuento: porcentajeCupon / 100, mensaje: `Cupón del ${porcentajeCupon}% aplicado.` }
    }

    return { valido: false, descuento: 0, mensaje: 'Cupón inválido.' }
}
