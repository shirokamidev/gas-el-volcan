import { beforeEach, describe, expect, it } from 'vitest'
import { cargarCategorias, guardarCategorias, nombreCategoria } from './categoriasLocales'

describe('Categorías persistidas', () => {
    beforeEach(() => localStorage.clear())

    // Correcta: La categoría original mantiene su nombre visible en la tienda
    it('Correcta: Recupera categorías y muestra una denominación legible', () => {
        expect(cargarCategorias().length).toBeGreaterThan(0)
        expect(nombreCategoria('cilindros')).toBe('Cilindros')

        // La administración puede agregar categorías sin alterar las existentes
        const categorias = cargarCategorias()
        const nuevas = [...categorias, { id: 203, valor: 'hogar', label: 'Artículos para el hogar' }]
        guardarCategorias(nuevas)
        expect(cargarCategorias()).toHaveLength(categorias.length + 1)
        expect(nombreCategoria('hogar')).toBe('Artículos para el hogar')
        expect(nombreCategoria('categoria-no-registrada')).toBe('categoria-no-registrada')
    })

    // Incorrecta: Un elemento nulo persistido no debe inutilizar todas las categorías
    // Prueba corregida: Validar los datos recuperados y separar las entradas dañadas sin interrumpir las válidas
    it('Incorrecta: Omite categorías corruptas durante la lectura de una categoría válida', () => {
        localStorage.setItem('categoriasVolcan', JSON.stringify([null, { id: 90, valor: 'especial', label: 'Especial' }]))
        expect(nombreCategoria('especial')).toBe('Especial')
    })
})
