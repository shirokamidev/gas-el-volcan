import { useCallback, useMemo, useState } from 'react'
import AuthContext from './AuthContext'
import { prepararRegistroLocal, verificarIngresoLocal } from '../services/cuentasLocales'
import { cargarUsuarios, guardarArreglo } from '../services/almacenamientoDatos'
import { validarCorreoPermitido } from '../utils/validacionesPersonales'
import { validarRutRegistro } from '../utils/validacionesAutenticacion'

// Recupera la sesión de la pestaña si ya había sido iniciada
function cargarSesion() {
    try {
        const sesion = sessionStorage.getItem('accesoUsuarioVolcan')
        if (sesion) {
            const usuario = JSON.parse(sesion)
            // La sesión no autoriza a una cuenta que ya no existe
            const existente = cargarUsuarios().find(cuenta => cuenta.id === usuario.id)
            // Una sesión antigua con contraseña deja de ser válida si la clave cambió.
            if (existente && usuario.password && usuario.password !== existente.password) {
                sessionStorage.removeItem('accesoUsuarioVolcan')
                return null
            }
            if (existente && existente.correo.toLowerCase() === usuario.correo.toLowerCase()) {
                // La sesión utiliza los datos registrados y no guarda la contraseña.
                const { password, ...datosCuenta } = existente
                void password
                return datosCuenta
            }
            sessionStorage.removeItem('accesoUsuarioVolcan')
        }
    } catch (error) {
        console.warn('No se pudo recuperar la sesión', error)
    }
    return null
}

function AuthProvider({ children }) {
    const [usuarioActual, setUsuarioActual] = useState(cargarSesion)

    const registrar = useCallback(datos => {
        const usuarios = cargarUsuarios()
        const resultado = prepararRegistroLocal(datos, usuarios)
        if (!resultado.exito) return resultado
        if (!guardarArreglo('usuariosVolcan', [...usuarios, resultado.cuenta])) {
            return { exito: false, mensaje: 'No fue posible guardar la cuenta en este navegador.' }
        }
        return { exito: true, mensaje: 'Cuenta registrada correctamente.' }
    }, [])

    const iniciarSesion = useCallback((correo, clave) => {
        const resultado = verificarIngresoLocal(correo, clave, cargarUsuarios())
        if (resultado.exito) {
            try {
                sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify(resultado.usuario))
                setUsuarioActual(resultado.usuario)
            } catch (error) {
                return { exito: false, mensaje: 'No se pudo iniciar la sesión en este navegador.' }
            }
        }
        return resultado
    }, [])

    const cerrarSesion = useCallback(() => {
        sessionStorage.removeItem('accesoUsuarioVolcan')
        setUsuarioActual(null)
    }, [])

    const actualizarPerfil = useCallback(cambios => {
        if (Object.hasOwn(cambios, 'rol') || Object.hasOwn(cambios, 'id') || Object.hasOwn(cambios, 'password')) {
            return { exito: false, mensaje: 'Estos datos no se pueden modificar desde el perfil.' }
        }
        if (!usuarioActual) return { exito: false, mensaje: 'Inicia sesión para continuar.' }
        const usuarios = cargarUsuarios()
        if (Object.hasOwn(cambios, 'correo')) {
            if (usuarioActual.rol !== 'administrador') {
                return { exito: false, mensaje: 'No puedes modificar este correo desde aquí.' }
            }
            const errorCorreo = validarCorreoPermitido(cambios.correo)
            if (errorCorreo) return { exito: false, mensaje: errorCorreo }
            const duplicado = usuarios.some(usuario => {
                return usuario.id !== usuarioActual.id && usuario.correo.toLowerCase() === cambios.correo.trim().toLowerCase()
            })
            if (duplicado) return { exito: false, mensaje: 'Este correo ya se encuentra registrado.' }
        }
        if (Object.hasOwn(cambios, 'rut')) {
            if (usuarioActual.rol !== 'administrador') {
                return { exito: false, mensaje: 'No puedes modificar el RUT de esta cuenta.' }
            }
            let errorRut = ''
            if (cambios.rut.trim().toUpperCase() !== usuarioActual.rut.toUpperCase()) {
                errorRut = validarRutRegistro(cambios.rut)
            }
            if (errorRut) return { exito: false, mensaje: errorRut }
            const duplicado = usuarios.some(usuario => {
                return usuario.id !== usuarioActual.id && usuario.rut.toUpperCase() === cambios.rut.trim().toUpperCase()
            })
            if (duplicado) return { exito: false, mensaje: 'Este RUT ya se encuentra registrado.' }
        }
        const datosNuevos = { ...cambios }
        if (Object.hasOwn(datosNuevos, 'correo')) datosNuevos.correo = datosNuevos.correo.trim().toLowerCase()
        if (Object.hasOwn(datosNuevos, 'rut')) datosNuevos.rut = datosNuevos.rut.trim().toUpperCase()
        const nuevoUsuario = { ...usuarioActual, ...datosNuevos }
        const datos = usuarios.map(usuario => {
            if (usuario.id !== usuarioActual.id) return usuario
            return { ...usuario, ...datosNuevos }
        })
        if (!guardarArreglo('usuariosVolcan', datos)) return { exito: false, mensaje: 'No se pudo guardar el perfil.' }
        try {
            sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify(nuevoUsuario))
            setUsuarioActual(nuevoUsuario)
        } catch (error) {
            console.warn('No se pudo actualizar la sesión', error)
            return { exito: false, mensaje: 'No se pudo actualizar la sesión.' }
        }
        return { exito: true, mensaje: 'Cambios guardados correctamente.' }
    }, [usuarioActual])

    const cambiarPassword = useCallback((actual, nueva) => {
        if (!usuarioActual) return { exito: false, mensaje: 'Inicia sesión para continuar.' }
        const usuarios = cargarUsuarios()
        const cuenta = usuarios.find(usuario => usuario.id === usuarioActual.id)
        if (!cuenta) return { exito: false, mensaje: 'No se encontró la cuenta.' }
        let claveGuardada = cuenta.password
        if (!claveGuardada) {
            if (cuenta.rol === 'administrador') claveGuardada = 'admin'
            if (cuenta.rol === 'cliente' || cuenta.rol === 'vendedor') claveGuardada = 'demo1234'
        }
        if (claveGuardada !== actual) return { exito: false, mensaje: 'La contraseña actual es incorrecta.' }
        if (nueva.length < 4 || nueva.length > 10) return { exito: false, mensaje: 'La contraseña debe tener entre 4 y 10 caracteres.' }
        const datos = usuarios.map(usuario => {
            if (usuario.id !== cuenta.id) return usuario
            return { ...usuario, password: nueva }
        })
        if (!guardarArreglo('usuariosVolcan', datos)) return { exito: false, mensaje: 'No se pudo guardar la contraseña.' }
        // La sesión conserva el usuario sin incluir la contraseña.
        try {
            sessionStorage.setItem('accesoUsuarioVolcan', JSON.stringify(usuarioActual))
            setUsuarioActual({ ...usuarioActual })
        } catch (error) {
            console.warn('No se pudo actualizar la sesión', error)
            return { exito: false, mensaje: 'No se pudo actualizar la sesión.' }
        }
        return { exito: true, mensaje: 'Contraseña actualizada correctamente.' }
    }, [usuarioActual])

    const eliminarCuenta = useCallback(clave => {
        if (!usuarioActual || usuarioActual.rol === 'administrador') return { exito: false, mensaje: 'No es posible eliminar esta cuenta.' }
        const usuarios = cargarUsuarios()
        const cuenta = usuarios.find(usuario => usuario.id === usuarioActual.id)
        if (!cuenta) return { exito: false, mensaje: 'No se encontró la cuenta.' }
        let guardada = cuenta.password
        if (!guardada) guardada = 'demo1234'
        if (guardada !== clave) return { exito: false, mensaje: 'La contraseña es incorrecta.' }
        if (!guardarArreglo('usuariosVolcan', usuarios.filter(usuario => usuario.id !== cuenta.id))) {
            return { exito: false, mensaje: 'No se pudo eliminar la cuenta.' }
        }
        sessionStorage.removeItem('accesoUsuarioVolcan')
        setUsuarioActual(null)
        return { exito: true, mensaje: 'Cuenta eliminada de este navegador.' }
    }, [usuarioActual])

    const valor = useMemo(() => ({ usuarioActual, registrar, iniciarSesion, cerrarSesion, actualizarPerfil, cambiarPassword, eliminarCuenta }), [usuarioActual, registrar, iniciarSesion, cerrarSesion, actualizarPerfil, cambiarPassword, eliminarCuenta])
    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export default AuthProvider
