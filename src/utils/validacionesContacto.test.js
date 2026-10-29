import { describe, expect, it } from 'vitest'
import { validarMensajeContacto, validarAsuntoContacto, validarFormularioContacto } from './validacionesContacto'

describe('Mensajes del formulario de contacto', () => {
    // Correcta: Se comprueba el límite sin almacenar los mensajes en el navegador
    it('Correcta: Valida asunto permitido y límite de mensaje', () => {
        expect(validarAsuntoContacto('reclamo')).toBe('')
        expect(validarAsuntoContacto('')).toBe('Debes seleccionar el asunto de tu mensaje.')
        expect(validarAsuntoContacto('desconocido')).toBe('El asunto seleccionado no está disponible.')
        expect(validarMensajeContacto('Solicito información')).toBe('')
        expect(validarMensajeContacto('x'.repeat(501))).not.toBe('')

        const datos = {
            nombre: 'Camila Soto Miranda',
            correo: 'csoto.miranda@gmail.com',
            telefono: '971283940',
            asunto: 'consulta',
            mensaje: 'Consulta sobre despacho.'
        }
        expect(validarFormularioContacto(datos)).toEqual({ nombre: '', correo: '', telefono: '', asunto: '', mensaje: '' })
    })

    // Incorrecta: Un mensaje aparentemente vacío no debe registrarse como reclamo válido
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: Rechaza mensajes formados solo por caracteres invisibles', () => {
        expect(validarMensajeContacto('\u200b\u200b')).not.toBe('')
        expect(validarFormularioContacto({ telefono: '' }).telefono).toBe('El teléfono es obligatorio.')
    })
})
