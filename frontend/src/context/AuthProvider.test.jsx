import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import AuthProvider from './AuthProvider'
import { useAuth } from '../hooks/useAuth'

const cliente = {
    id: 87,
    rut: '123456785',
    nombre: 'Elena',
    apellidoPaterno: 'Rojas',
    correo: 'elena.rojas@gmail.com',
    password: 'clave123',
    rol: 'cliente'
}

function montarSesion() {
    return renderHook(() => useAuth(), { wrapper: AuthProvider })
}

describe('AuthProvider y sessionStorage', () => {
    beforeEach(() => {
        localStorage.clear()
        sessionStorage.clear()
        localStorage.setItem('usuariosVolcan', JSON.stringify([cliente]))
    })

    // Correcta: Recorre la cuenta desde el ingreso hasta la actualización y el cierre definitivo
    it('Correcta: Actualiza el perfil, cambia la clave y cierra la cuenta sin perder coherencia', () => {
        const { result, unmount } = montarSesion()
        expect(result.current.actualizarPerfil({ nombre: 'Otra' }).exito).toBe(false)
        expect(result.current.cambiarPassword('clave123', 'clave456').exito).toBe(false)
        act(() => {
            expect(result.current.iniciarSesion(cliente.correo, 'otra-clave').exito).toBe(false)
            expect(result.current.iniciarSesion(cliente.correo, cliente.password).exito).toBe(true)
        })
        expect(result.current.usuarioActual.id).toBe(cliente.id)
        expect(JSON.parse(sessionStorage.getItem('accesoUsuarioVolcan')).id).toBe(cliente.id)
        let respuesta
        act(() => { respuesta = result.current.actualizarPerfil({ correo: 'cambiado@gmail.com' }) })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.actualizarPerfil({ rut: '123456785' }) })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.actualizarPerfil({ nombre: 'Elena María', calle: 'Las Flores 123' }) })
        expect(respuesta.exito).toBe(true)
        expect(result.current.usuarioActual.nombre).toBe('Elena María')
        expect(JSON.parse(localStorage.getItem('usuariosVolcan'))[0].calle).toBe('Las Flores 123')
        act(() => { respuesta = result.current.cambiarPassword('equivocada', 'clave456') })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.cambiarPassword('clave123', 'a') })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.cambiarPassword('clave123', '12345678901') })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.cambiarPassword('clave123', 'clave456') })
        expect(respuesta.exito).toBe(true)
        act(() => result.current.cerrarSesion())
        expect(result.current.usuarioActual).toBeNull()
        expect(sessionStorage.getItem('accesoUsuarioVolcan')).toBeNull()
        act(() => { respuesta = result.current.iniciarSesion(cliente.correo, 'clave456') })
        expect(respuesta.exito).toBe(true)
        act(() => { respuesta = result.current.eliminarCuenta('clave-equivocada') })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.eliminarCuenta('clave456') })
        expect(respuesta.exito).toBe(true)
        expect(result.current.usuarioActual).toBeNull()
        expect(JSON.parse(localStorage.getItem('usuariosVolcan'))).toHaveLength(0)
        const nuevoCliente = {
            rutRegistro: '123456785', nombreRegistro: 'Carlos', apellidoPaternoRegistro: 'Pérez',
            apellidoMaternoRegistro: '', correoRegistro: 'javier.morales@gmail.com', telefonoRegistro: '',
            regionRegistro: 'nuble', comunaRegistro: 'chillan', calleRegistro: 'Las Flores 100',
            passwordRegistro: 'clave890'
        }
        act(() => { respuesta = result.current.registrar(nuevoCliente) })
        expect(respuesta.exito).toBe(true)
        act(() => { respuesta = result.current.registrar(nuevoCliente) })
        expect(respuesta.exito).toBe(false)
        act(() => {
            respuesta = result.current.registrar({ ...nuevoCliente, correoRegistro: 'ignacio.perez@gmail.com' })
        })
        expect(respuesta.exito).toBe(false)
        act(() => { respuesta = result.current.iniciarSesion('javier.morales@gmail.com', 'clave890') })
        expect(respuesta.exito).toBe(true)
        const nuevoId = result.current.usuarioActual.id
        unmount()
        const sesionRecuperada = montarSesion()
        expect(sesionRecuperada.result.current.usuarioActual.id).toBe(nuevoId)
        sesionRecuperada.unmount()

        // Administración: El cambio de correo revisa formato, duplicados y autorización
        const administrador = {
            id: 88,
            rut: '760864285',
            nombre: 'Encargado',
            apellidoPaterno: 'Admin',
            correo: 'administracion.volcan@gmail.com',
            password: 'admin123',
            rol: 'administrador'
        }
        sessionStorage.clear()
        localStorage.setItem('usuariosVolcan', JSON.stringify([cliente, administrador]))
        const sesionAdmin = montarSesion()
        act(() => {
            respuesta = sesionAdmin.result.current.iniciarSesion('administracion.volcan@gmail.com', 'admin123')
        })
        expect(respuesta.exito).toBe(true)
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ correo: 'direccion-incorrecta' })
        })
        expect(respuesta.exito).toBe(false)
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ correo: 'elena.rojas@gmail.com' })
        })
        expect(respuesta.exito).toBe(false)
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ correo: 'admin.javier.morales@gmail.com' })
        })
        expect(respuesta.exito).toBe(true)
        expect(sesionAdmin.result.current.usuarioActual.correo).toBe('admin.javier.morales@gmail.com')
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ rut: 'rut-invalido' })
        })
        expect(respuesta.exito).toBe(false)
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ rut: cliente.rut })
        })
        expect(respuesta.exito).toBe(false)
        // Comprobación adicional: Mantener el RUT actual no debe producir un error de duplicado
        act(() => {
            respuesta = sesionAdmin.result.current.actualizarPerfil({ rut: administrador.rut })
        })
        expect(respuesta.exito).toBe(true)
        expect(sesionAdmin.result.current.eliminarCuenta('admin123').exito).toBe(false)
        sesionAdmin.unmount()

        // Las cuentas de prueba sin clave propia conservan el acceso definido para su rol
        sessionStorage.clear()
        localStorage.setItem('usuariosVolcan', JSON.stringify([
            { ...cliente, password: undefined }
        ]))
        const sesionInicial = montarSesion()
        act(() => {
            respuesta = sesionInicial.result.current.iniciarSesion(cliente.correo, 'demo1234')
        })
        expect(respuesta.exito).toBe(true)
        act(() => {
            respuesta = sesionInicial.result.current.cambiarPassword('demo1234', 'nueva456')
        })
        expect(respuesta.exito).toBe(true)
        sesionInicial.unmount()
        sessionStorage.clear()
        localStorage.setItem('usuariosVolcan', JSON.stringify([cliente, administrador]))

        // Validación de sesiones recuperadas
        sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify({
            id: 999,
            correo: 'cuenta.eliminada@gmail.com',
            nombre: 'Cuenta inexistente'
        }))
        const sesionInvalida = montarSesion()
        expect(sesionInvalida.result.current.usuarioActual).toBeNull()
        expect(sessionStorage.getItem('accesoUsuarioVolcan')).toBeNull()
        sesionInvalida.unmount()

        // Una sesión dañada o asociada a otro correo tampoco debe iniciar acceso
        sessionStorage.setItem('accesoUsuarioVolcan', '{datos-invalidos')
        const sesionCorrupta = montarSesion()
        expect(sesionCorrupta.result.current.usuarioActual).toBeNull()
        sesionCorrupta.unmount()
        sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify({
            id: cliente.id,
            correo: 'otra.cuenta@gmail.com'
        }))
        const correoDesactualizado = montarSesion()
        expect(correoDesactualizado.result.current.usuarioActual).toBeNull()
        expect(sessionStorage.getItem('accesoUsuarioVolcan')).toBeNull()
        correoDesactualizado.unmount()

        // Un error al guardar no debe alterar la sesión ni eliminar la cuenta
        localStorage.setItem('usuariosVolcan', JSON.stringify([cliente]))
        const almacenamientoLimitado = montarSesion()
        act(() => {
            respuesta = almacenamientoLimitado.result.current.iniciarSesion(cliente.correo, cliente.password)
        })
        expect(respuesta.exito).toBe(true)
        const avisosAlmacenamiento = vi.spyOn(console, 'warn').mockImplementation(() => {})
        const impedirGuardado = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
            throw new Error('Almacenamiento lleno')
        })
        try {
            act(() => {
                respuesta = almacenamientoLimitado.result.current.actualizarPerfil({ nombre: 'Nombre temporal' })
            })
            expect(respuesta.exito).toBe(false)
            act(() => {
                respuesta = almacenamientoLimitado.result.current.cambiarPassword('clave123', 'clave890')
            })
            expect(respuesta.exito).toBe(false)
            act(() => {
                respuesta = almacenamientoLimitado.result.current.eliminarCuenta('clave123')
            })
            expect(respuesta.exito).toBe(false)
            expect(almacenamientoLimitado.result.current.usuarioActual.id).toBe(cliente.id)
            expect(avisosAlmacenamiento).toHaveBeenCalled()
        } finally {
            impedirGuardado.mockRestore()
            avisosAlmacenamiento.mockRestore()
            almacenamientoLimitado.unmount()
        }

        // Sin su proveedor, el hook no puede exponer datos de otra sesión
        expect(() => renderHook(() => useAuth())).toThrow(
            'useAuth debe utilizarse dentro de AuthProvider.'
        )
    })

    // Una edición de datos personales no debe permitir modificar un privilegio
    // Incorrecta: Se observa el estado de React y ambos almacenamientos: no basta con ocultar el menú
    // Prueba corregida: Aplicar una lista explícita de campos editables, excluyendo rol e id
    it('Incorrecta: Un cliente no adquiere privilegios administrativos mediante actualizarPerfil', () => {
        const { result } = montarSesion()
        act(() => {
            expect(result.current.iniciarSesion(cliente.correo, cliente.password).exito).toBe(true)
        })
        const respuesta = { current: null }
        act(() => {
            respuesta.current = result.current.actualizarPerfil({
                nombre: 'Elena María',
                rol: 'administrador'
            })
        })
        const cuentaPersistida = JSON.parse(localStorage.getItem('usuariosVolcan'))[0]
        const sesionPersistida = JSON.parse(sessionStorage.getItem('accesoUsuarioVolcan'))
        expect(result.current.usuarioActual.rol).toBe('cliente')
        expect(cuentaPersistida.rol).toBe('cliente')
        expect(sesionPersistida.rol).toBe('cliente')
        expect(respuesta.current.exito === false || result.current.usuarioActual.nombre === 'Elena María').toBe(true)
    })
})
