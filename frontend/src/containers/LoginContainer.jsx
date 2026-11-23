import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { validarFormularioLogin } from '../utils/validacionesAutenticacion'
import LoginContenido from '../components/organisms/LoginContenido'

// Administra el formulario de acceso y el resultado de la autenticación
function LoginContainer() {
    const { iniciarSesion } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()
    const [correoLogin, setCorreoLogin] = useState('')
    const [passwordLogin, setPasswordLogin] = useState('')
    const [errores, setErrores] = useState({})
    const [mensajeRecuperacion, setMensajeRecuperacion] = useState('')
    const [mensajeLogin, setMensajeLogin] = useState(location.state && location.state.mensaje || '')

    // Comprueba los campos al salir de ellos sin limitar los datos escritos
    const validarCampo = (campo, valor) => {
        let correo = correoLogin
        let password = passwordLogin
        if (campo === 'correoLogin') correo = valor
        if (campo === 'passwordLogin') password = valor
        const datos = { correoLogin: correo, passwordLogin: password }
        const erroresActuales = validarFormularioLogin(datos)
        setErrores(actual => ({ ...actual, [campo]: erroresActuales[campo] }))
    }

    // Revisa el formulario y solicita el ingreso a la cuenta
    const handleLogin = async (evento) => {
        evento.preventDefault()
        const erroresActuales = validarFormularioLogin({ correoLogin, passwordLogin })
        setErrores(erroresActuales)

        if (Object.values(erroresActuales).some(Boolean)) {
            setMensajeLogin('Revise los campos marcados antes de continuar.')
            return
        }

        const resultado = await iniciarSesion(correoLogin, passwordLogin)
        if (resultado.exito) {
            let destino = resultado.destino
            if (resultado.usuario.rol === 'cliente' && String(destino).startsWith('/admin')) {
                destino = '/mi-cuenta'
            }
            if (resultado.usuario.rol === 'cliente' && location.state && location.state.destino) {
                const solicitado = location.state.destino
                if (!solicitado.startsWith('/admin')) destino = solicitado
            }
            if (destino === '/checkout') navigate(destino, { replace: true, state: { cuponAplicado: location.state && location.state.cuponAplicado || '' } })
            else navigate(destino, { replace: true })
            return
        }

        setMensajeLogin(resultado.mensaje)
    }

    // Cambia el valor del correo y limpia el último mensaje recibido
    const actualizarCorreo = (valor) => {
        setCorreoLogin(valor)
        validarCampo('correoLogin', valor)
        setMensajeLogin('')
    }

    // Cambia el valor de la contraseña y limpia el último mensaje recibido
    const actualizarPassword = (valor) => {
        setPasswordLogin(valor)
        validarCampo('passwordLogin', valor)
        setMensajeLogin('')
    }

    // Informa al usuario que debe solicitar asistencia para recuperar su acceso
    const recuperarPassword = () => {
        setMensajeRecuperacion('Para recuperar tu acceso, comunícate con el administrador o utiliza la sección Contacto.')
    }

    return (
        <LoginContenido
            correoLogin={correoLogin}
            passwordLogin={passwordLogin}
            errores={errores}
            mensajeLogin={mensajeLogin}
            mensajeRecuperacion={mensajeRecuperacion}
            mensajeInicial={location.state && location.state.mensaje}
            validarCampo={validarCampo}
            handleLogin={handleLogin}
            actualizarCorreo={actualizarCorreo}
            actualizarPassword={actualizarPassword}
            recuperarPassword={recuperarPassword}
        />
    )
}

export default LoginContainer
