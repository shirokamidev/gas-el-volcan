import { beforeEach, describe, expect, it } from 'vitest'
import { crearContacto, consultarContacto, listarContactos, responderContacto } from './contactosLocales'

const datos = { nombre: 'Ana Soto', correo: 'ana.soto@gmail.com', telefono: '912345678', asunto: 'consulta', mensaje: 'Necesito información.' }

beforeEach(() => localStorage.removeItem('contactosVolcan'))

describe('Persistencia local de los mensajes de contacto', () => {
    // Correcta: Guarda una consulta y permite recuperar su respuesta con el mismo código
    it('Correcta: Registra y responde una consulta', () => {
        const { codigo } = crearContacto(datos)
        expect(codigo).toMatch(/^[A-HJ-NP-Z2-9]{20}$/)
        const contacto = consultarContacto(codigo)
        expect(contacto.estado).toBe('Pendiente')
        responderContacto(contacto.id, 'Gracias por contactarnos.')
        expect(consultarContacto(codigo).respuesta).toBe('Gracias por contactarnos.')
        expect(listarContactos()).toHaveLength(1)
    })

    // Incorrecta: Un mensaje inválido o un código inexistente no debe generar registros
    it('Incorrecta: Rechaza datos incompletos y códigos desconocidos', () => {
        expect(() => crearContacto({ ...datos, mensaje: '' })).toThrow()
        expect(() => consultarContacto('AAAAAAAAAAAAAAAAAAAA')).toThrow()
        expect(listarContactos()).toHaveLength(0)
    })
})
