import { describe, expect, it } from 'vitest'
import { validarProductoAdmin, validarUsuarioAdmin } from './validacionesAdmin'

const producto = {
    codigo: 'CL501',
    nombre: 'Cilindro seguro',
    categoria: '1',
    precioResidencial: '12000',
    precioComercial: '10000',
    stock: '7',
    stockCritico: '2',
    descripcion: ''
}

describe('validarProductoAdmin', () => {
    // Correcta: El formulario debe impedir cantidades y precios negativos
    it('Correcta: Acepta importes enteros y detecta un stock negativo', () => {
        expect(Object.keys(validarProductoAdmin(producto))).toHaveLength(0)
        expect(Object.keys(validarProductoAdmin({ ...producto, stock: 0 }))).toHaveLength(0)
        expect(validarProductoAdmin({ ...producto, precioResidencial: 0 }).precioResidencial).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, stock: '-2' }).stock).toBe('El stock no puede ser negativo.')
        expect(validarProductoAdmin({ ...producto, precioComercial: 'abc' }).precioComercial).toContain('solo números enteros')
        expect(validarProductoAdmin({ ...producto, codigo: '' }).codigo).not.toBe('')
        expect(validarProductoAdmin({ ...producto, nombre: '' }).nombre).not.toBe('')
        expect(validarProductoAdmin({ ...producto, categoria: '' }).categoria).not.toBe('')
        expect(validarProductoAdmin({ ...producto, precioResidencial: '-1' }).precioResidencial).not.toBe('')
        expect(validarProductoAdmin({ ...producto, precioComercial: '-3' }).precioComercial).not.toBe('')
        expect(validarProductoAdmin({ ...producto, stockCritico: '-1' }).stockCritico).not.toBe('')

        // Los datos recuperados con formato inválido tampoco deben pasar la validación
        expect(validarProductoAdmin({ ...producto, categoria: 'desconocida' }).categoria).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, stock: '', stockCritico: '', descripcion: '', imagen: '' })).toEqual({})
        expect(validarProductoAdmin({ ...producto, precioResidencial: '' }).precioResidencial).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, precioComercial: '' }).precioComercial).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, precioComercial: '5.5' }).precioComercial).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, stockCritico: '5.5' }).stockCritico).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, descripcion: 'A'.repeat(501) }).descripcion).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, nombre: 'A'.repeat(101) }).nombre).toBeTruthy()

        // El formulario de usuarios diferencia creación, edición y datos personales inválidos
        const usuario = {
            rut: '123456785', nombre: 'Elena', apellidoPaterno: 'Rojas', apellidoMaterno: '',
            correo: 'elena.rojas@gmail.com', telefono: '912345678',
            region: 'Región de Ñuble', comuna: 'Chillán', direccion: 'Las Flores 100',
            rol: 'cliente', password: 'clave123'
        }
        expect(Object.keys(validarUsuarioAdmin(usuario, false))).toHaveLength(0)
        expect(Object.keys(validarUsuarioAdmin({ ...usuario, password: '' }, true, usuario.rut))).toHaveLength(0)
        expect(validarUsuarioAdmin({ ...usuario, nombre: '' }, false).nombre).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, apellidoPaterno: '' }, false).apellidoPaterno).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, apellidoMaterno: 'A'.repeat(101) }, false).apellidoMaterno).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, correo: 'sin-correo' }, false).correo).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, telefono: '' }, false).telefono).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, telefono: 'abcdefghi' }, false).telefono).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, region: 'desconocida' }, false).region).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, comuna: '' }, false).comuna).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, direccion: '' }, false).direccion).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, direccion: 'A'.repeat(301) }, false).direccion).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, rol: 'externo' }, false).rol).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, password: '' }, false).password).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, password: 'abc' }, false).password).toBeTruthy()
        expect(validarUsuarioAdmin({ ...usuario, password: 'A'.repeat(11) }, false).password).toBeTruthy()
    })

    // La notación exponencial no debería superar una entrada de solo dígitos
    // Incorrecta: La descripción mantiene el límite de 500 caracteres del formulario
    // Prueba corregida: Aplicar el mismo límite al crear y editar productos administrativos
    it('Incorrecta: Rechaza una descripción de 501 caracteres sin truncar el contenido', () => {
        const datos = { ...producto, descripcion: 'A'.repeat(501) }
        expect(validarProductoAdmin(datos).descripcion).toBeTruthy()
        expect(validarProductoAdmin({ ...producto, descripcion: 'A'.repeat(500) }).descripcion).toBeFalsy()
    })
})
