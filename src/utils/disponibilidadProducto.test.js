import { describe, expect, it } from 'vitest'
import { tieneStockBajo } from './disponibilidadProducto'

describe('Alertas de inventario', () => {
    // Correcta: El límite inclusivo evita omitir el último producto que requiere atención
    it('Correcta: Identifica el stock bajo sin confundirlo con un producto agotado', () => {
        expect(tieneStockBajo(20)).toBe(true)
        expect(tieneStockBajo(21)).toBe(false)
        expect(tieneStockBajo(0)).toBe(false)
    })

    // Incorrecta: La lectura desde almacenamiento debe distinguir números y textos corruptos
    // Prueba corregida: Validar el stock como cantidad numérica no negativa antes de actualizar compras o inventario
    it('Incorrecta: No acepta un stock textual como si fuera inventario numérico', () => {
        expect(tieneStockBajo('10')).toBe(false)
    })
})
