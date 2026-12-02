import { describe, expect, it } from 'vitest'
import { filtrarProductos } from './filtrarProductos'

const producto = { id: 1, codigo: 'CL001', categoria: '1', nombre: 'Cilindro Ñuble', descripcion: 'Gas doméstico' }

describe('Búsqueda del catálogo', () => {
    // Correcta: El buscador no debe depender de mayúsculas ni tildes
    it('Correcta: Combina búsqueda por palabras, tildes y categoría', () => {
        expect(filtrarProductos([producto], '1', 'nuble cilindro')).toHaveLength(1)
        expect(filtrarProductos([producto], '4', 'Región de Ñuble')).toHaveLength(0)
    })

    // Incorrecta: Un registro corrupto no debería impedir buscar en el resto del catálogo
    // Prueba corregida: Omitir los registros nulos y continuar el recorrido con los datos válidos
    it('Incorrecta: Omite registros nulos sin interrumpir una búsqueda válida', () => {
        expect(filtrarProductos([producto, null], 'todos', 'cilindro')).toEqual([producto])
        expect(filtrarProductos([null, producto, undefined], 'todos', '')).toEqual([producto])
        expect(filtrarProductos([producto, 9], '1', 'gas')).toEqual([producto])
        expect(filtrarProductos([producto], '4', 'gas')).toEqual([])
    })
})
