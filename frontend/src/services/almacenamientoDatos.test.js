import { describe, expect, it, vi, afterEach } from 'vitest'
import { cargarProductos, cargarUsuarios, actualizarUsuarios, obtenerLimiteCritico } from './almacenamientoDatos'

// Las pruebas simulan la respuesta HTTP, sin almacenar datos en el navegador.
afterEach(() => vi.unstubAllGlobals())

describe('Datos recuperados desde la API', () => {
    // Correcta: Comprueba la respuesta esperada de la API
    it('Correcta: Recupera los productos y valida el límite crítico', () => {
        expect(cargarProductos().length).toBeGreaterThan(0)
        expect(obtenerLimiteCritico({ stockCritico: -3 })).toBe(0)
        expect(obtenerLimiteCritico({ stockCritico: 4 })).toBe(4)
    })

    // Incorrecta: Una respuesta inesperada no debe alterar el estado
    // Prueba corregida: Verificar el resultado devuelto por la API
    it('Incorrecta: Actualiza la lista de usuarios con la respuesta del servidor', async () => {
        const usuarios = [{ id: 12, nombre: 'Usuario de prueba' }]
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(usuarios))))
        await actualizarUsuarios()
        expect(cargarUsuarios()).toEqual(usuarios)
    })
})
