import { beforeEach, describe, expect, it } from 'vitest'
import { cargarProductos, cargarUsuarios, guardarArreglo, leerArreglo, obtenerLimiteCritico } from './almacenamientoDatos'

const producto = {
    id: 99, codigo: 'CL099', nombre: 'Gas de ensayo', categoria: 'cilindros',
    stock: 8, stockCritico: 2, precioResidencial: 12000, precioComercial: 11000
}

describe('Recuperación de datos locales', () => {
    beforeEach(() => localStorage.clear())

    // Correcta: Una escritura de JSON malformado no debe derribar la aplicación
    it('Correcta: Recupera valores iniciales si JSON está corrupto', () => {
        localStorage.setItem('articulosEnsayo', '{mal')
        expect(leerArreglo('articulosEnsayo', [producto])).toEqual([producto])
        expect(leerArreglo('sinDatos', [producto])).toEqual([producto])
        localStorage.setItem('articulosEnsayo', JSON.stringify({ clave: 'incompatible' }))
        expect(leerArreglo('articulosEnsayo', [producto])).toEqual([producto])
        expect(guardarArreglo('productosVolcan', [{ ...producto, imagen: 'assets/images/cilindro.png', stockCritico: -3 }])).toBe(true)
        const recuperados = cargarProductos()
        expect(recuperados[0].imagen).toBe('/images/cilindro.png')
        expect(obtenerLimiteCritico(recuperados[0])).toBe(0)
        expect(obtenerLimiteCritico({ ...producto, stockCritico: 4 })).toBe(4)
        localStorage.setItem('usuariosVolcan', JSON.stringify([{ id: 2, nombre: 'Elena', apellidoPaterno: 'Rojas', apellidoMaterno: 'Lagos' }]))
        const usuarios = cargarUsuarios()
        expect(usuarios[0].apellidoPaterno).toBe('Rojas')
        expect(usuarios[0].apellidoMaterno).toBe('Lagos')
        // Un stock crítico heredado inválido no debe sobrescribir un valor de referencia válido.
        localStorage.setItem('productosVolcan', JSON.stringify([{ ...producto, id: 1, stockCritico: -1 }]))
        const inicialRecuperado = cargarProductos()[0]
        expect(inicialRecuperado.stock).toBe(8)
        expect(Number.isSafeInteger(inicialRecuperado.stockCritico)).toBe(true)
        // El RUT de prueba antiguo se migra una sola vez en la persistencia local.
        localStorage.setItem('usuariosVolcan', JSON.stringify([
            { id: 3, rut: '225810295', correo: 'csoto.miranda@gmail.com' }
        ]))
        expect(cargarUsuarios()[0].rut).toBe('22581029K')
        expect(cargarUsuarios()[0].rut).toBe('22581029K')
    })

    // Incorrecta: Las existencias de origen local requieren verificación al restaurarse
    // Prueba corregida: Validar el stock como cantidad numérica no negativa antes de actualizar compras o inventario
    it('Incorrecta: Aísla un producto persistido con stock negativo', () => {
        localStorage.setItem('productosVolcan', JSON.stringify([{ ...producto, stock: -9 }]))
        expect(cargarProductos().every(item => Number.isSafeInteger(item.stock) && item.stock >= 0)).toBe(true)
    })
})
