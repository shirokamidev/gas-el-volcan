import { describe, expect, it } from 'vitest'
import { formatearPrecio } from './formatearPrecio'

describe('Importes presentados a clientes', () => {
    // Correcta: Los importes legítimos mantienen la notación chilena
    it('Correcta: Da formato a miles sin alterar el valor numérico original', () => {
        expect(formatearPrecio(6500)).toMatch(/6\.500/)
        expect(formatearPrecio(0)).toBe('0')
    })

    // Incorrecta: Una cantidad no finita jamás debe anunciarse como precio comercial
    // Prueba corregida: Validar y convertir las cantidades a números finitos antes de calcular o mostrar resultados
    it('Incorrecta: No muestra NaN al recibir un precio corrupto desde almacenamiento', () => {
        expect(formatearPrecio(Number.NaN)).not.toMatch(/NaN/i)
    })
})
