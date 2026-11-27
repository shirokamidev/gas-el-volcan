import { describe, expect, it } from 'vitest'
import { normalizarTexto } from './normalizarTexto'

describe('Búsqueda tolerante a tildes y datos invisibles', () => {
    // Correcta: Una búsqueda por nombre debe producir el mismo criterio con o sin tildes
    it('Correcta: Normaliza mayúsculas, acentos y espacios antes de filtrar productos', () => {
        expect(normalizarTexto('  CILÍNDRO DE GAS  ')).toBe('cilindro de gas')
        expect(normalizarTexto('ÑUBLE')).toBe('Región de Ñuble')
        expect(normalizarTexto(null)).toBe('')
    })

    // Incorrecta: Los caracteres invisibles no deben dividir palabras ni alterar la búsqueda de clientes
    // Prueba corregida: Eliminar caracteres invisibles y rechazar campos cuyo contenido visible esté vacío
    it('Incorrecta: Elimina separadores Unicode invisibles insertados en nombres de productos', () => {
        expect(normalizarTexto('Cili\u200Bndro de Gas')).toBe('cilindro de gas')
    })
})
