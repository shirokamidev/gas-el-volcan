// Informa que se guardó la preferencia sin ofrecer un envío de correos aún no implementado
export const AVISO_NOVEDADES = 'El envío de novedades por correo electrónico estará disponible en una futura actualización.'

export function mensajePreferencia(recibirNovedades) {
    if (recibirNovedades) {
        return `Tu preferencia de recibir novedades se guardó correctamente. ${AVISO_NOVEDADES}`
    }
    return 'Tu preferencia se guardó correctamente. No deseas recibir novedades.'
}
