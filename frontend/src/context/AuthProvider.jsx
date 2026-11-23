import { useCallback, useEffect, useMemo, useState } from 'react'
import AuthContext from './AuthContext'
import { solicitar } from '../services/api'
import { sesionInicial, cargarSesionServidor, limpiarSesionServidor } from '../services/inicializarApi'
import { actualizarUsuarios } from '../services/almacenamientoDatos'

function AuthProvider({ children }) {
    const [usuarioActual, setUsuarioActual] = useState(sesionInicial)

    // Comprueba la sesión y solo renueva el plazo si hubo actividad del usuario
    useEffect(() => {
        if (!usuarioActual) {
            return
        }

        let actividad = false
        let comprobando = false
        let vigente = true

        function registrarActividad() {
            actividad = true
        }

        async function verificar() {
            if (comprobando) {
                return
            }

            comprobando = true

            try {
                if (actividad) {
                    actividad = false
                    await solicitar('/accesos/sesion', 'PUT')
                } else {
                    await solicitar('/accesos/sesion')
                }
            } catch (error) {
                if (vigente && error.estado === 401) {
                    limpiarSesionServidor()
                    setUsuarioActual(null)
                }
            } finally {
                comprobando = false
            }
        }

        window.addEventListener('click', registrarActividad)
        window.addEventListener('keydown', registrarActividad)
        window.addEventListener('scroll', registrarActividad, true)

        const intervalo = window.setInterval(verificar, 15000)

        return () => {
            vigente = false
            window.clearInterval(intervalo)
            window.removeEventListener('click', registrarActividad)
            window.removeEventListener('keydown', registrarActividad)
            window.removeEventListener('scroll', registrarActividad, true)
        }
    }, [usuarioActual])

    const registrar = useCallback(async datos => {
        try {
            await solicitar('/accesos/registro', 'POST', {
                rut: datos.rutRegistro, nombre: datos.nombreRegistro,
                apellidoPaterno: datos.apellidoPaternoRegistro, apellidoMaterno: datos.apellidoMaternoRegistro,
                correo: datos.correoRegistro, telefono: datos.telefonoRegistro,
                comuna: datos.comunaRegistro, direccion: datos.calleRegistro, password: datos.passwordRegistro
            })
            return { exito: true, mensaje: 'Cuenta registrada correctamente.' }
        } catch (error) {
            return { exito: false, mensaje: error.message }
        }
    }, [])

    const iniciarSesion = useCallback(async (correo, clave) => {
        try {
            await solicitar('/accesos/login', 'POST', { correo, password: clave })

            const usuario = await cargarSesionServidor()
            if (!usuario) {
                return { exito: false, mensaje: 'No fue posible iniciar sesión.' }
            }
            setUsuarioActual(usuario)
            let destino = '/'
            if (usuario.rol === 'administrador') destino = '/admin'
            if (usuario.rol === 'vendedor') destino = '/admin/productos'
            return { exito: true, usuario, destino }
        } catch (error) {
            limpiarSesionServidor()
            setUsuarioActual(null)
            return { exito: false, mensaje: error.message }
        }
    }, [])

    const cerrarSesion = useCallback(async () => {
        try {
            await solicitar('/accesos/logout', 'POST')

            limpiarSesionServidor()
            setUsuarioActual(null)
            return true
        } catch (error) {
            window.alert('No se pudo confirmar el cierre de sesión en el servidor. Inténtalo nuevamente.')
            return false
        }
    }, [])

    const actualizarPerfil = useCallback(async cambios => {
        try {
            const usuario = await solicitar('/accesos/perfil', 'PUT', cambios)

            if (usuario.rol === 'administrador') await actualizarUsuarios()
            setUsuarioActual(usuario)
            return { exito: true, mensaje: 'Cambios guardados correctamente.' }
        } catch (error) {
            return { exito: false, mensaje: error.message }
        }
    }, [])

    const cambiarPassword = useCallback(async (actual, nueva) => {
        try {
            const usuario = await solicitar('/accesos/password', 'PUT', { actual, nueva })

            setUsuarioActual(usuario)
            return { exito: true, mensaje: 'Contraseña actualizada correctamente.' }
        } catch (error) {
            return { exito: false, mensaje: error.message }
        }
    }, [])

    const eliminarCuenta = useCallback(async clave => {
        try {
            await solicitar('/accesos/perfil', 'DELETE', { password: clave })

            limpiarSesionServidor()
            setUsuarioActual(null)
            return { exito: true, mensaje: 'Cuenta eliminada correctamente.' }
        } catch (error) {
            return { exito: false, mensaje: error.message }
        }
    }, [])

    const valor = useMemo(() => ({ usuarioActual, registrar, iniciarSesion, cerrarSesion, actualizarPerfil, cambiarPassword, eliminarCuenta }), [usuarioActual, registrar, iniciarSesion, cerrarSesion, actualizarPerfil, cambiarPassword, eliminarCuenta])
    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export default AuthProvider
