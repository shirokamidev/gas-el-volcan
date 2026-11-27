import { describe, expect, it, vi, afterEach } from 'vitest'
import { cargarCategorias, guardarCategorias, nombreCategoria } from './gestionCategorias'

afterEach(() => vi.unstubAllGlobals())

describe('Categorías de la tienda', () => {
    // Correcta: Comprueba la respuesta esperada de la API
    it('Correcta: Crea una categoría y vuelve a consultar el listado de la API', async () => {
        const categorias = cargarCategorias()
        const nuevas = [...categorias, { id: 203, valor: 'hogar', label: 'Artículos para el hogar' }]
        const fetchApi = vi.fn()
            .mockResolvedValueOnce(new Response(JSON.stringify(nuevas[nuevas.length - 1]), { status: 201 }))
            .mockResolvedValueOnce(new Response(JSON.stringify(nuevas)))
        vi.stubGlobal('fetch', fetchApi)
        expect(await guardarCategorias(nuevas)).toBe(true)
        expect(cargarCategorias()).toHaveLength(nuevas.length)
        expect(nombreCategoria('hogar')).toBe('Artículos para el hogar')
    })

    // Incorrecta: Una respuesta inesperada no debe alterar el estado
    // Prueba corregida: Verificar el resultado devuelto por la API
    it('Incorrecta: Conserva la lista anterior si el servidor rechaza el cambio', async () => {
        const categorias = cargarCategorias()
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 409 })))
        expect(await guardarCategorias([...categorias, { id: 203, valor: 'hogar', label: 'Hogar' }])).toBe(false)
        expect(cargarCategorias()).toEqual(categorias)
    })
})
