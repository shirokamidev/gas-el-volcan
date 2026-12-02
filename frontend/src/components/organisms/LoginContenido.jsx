import { Link } from 'react-router-dom'
import CabeceraAutenticacion from './CabeceraAutenticacion'
import CampoPassword from '../molecules/CampoPassword'
import Boton from '../atoms/Boton'
import CampoTexto from '../atoms/CampoTexto'
import AyudaCorreo from '../atoms/AyudaCorreo'

// Formulario de acceso a Sucursal Virtual
function LoginContenido({ correoLogin, passwordLogin, errores, mensajeLogin, mensajeRecuperacion, mensajeInicial, validarCampo, handleLogin, actualizarCorreo, actualizarPassword, recuperarPassword }) {
    const registroExitoso = Boolean(mensajeInicial && mensajeLogin === mensajeInicial && mensajeInicial.startsWith('Cuenta registrada correctamente'))
    let claseMensajeLogin = 'mensaje-estado-formulario activo error'
    if (registroExitoso) claseMensajeLogin = 'mensaje-estado-formulario activo exito'
    return (
        <article className="tarjeta-ingreso">
            <CabeceraAutenticacion titulo="Bienvenido a Sucursal Virtual" subtitulo="Ingresa con tu correo y contraseña" />

            {/* Formulario de acceso con validaciones del proyecto */}
            <form id="form-login" className="formulario-generico" onSubmit={handleLogin} noValidate>
                <div className="grupo-input">
                    <label className="label-accesible" htmlFor="correo-login">Correo electrónico</label>
                    <CampoTexto
                        type="email"
                        id="correo-login"
                        placeholder="E-mail"
                        className={`input-campo${errores.correoLogin && ' campo-con-error' || ''}`}
                        value={correoLogin}
                        onChange={evento => actualizarCorreo(evento.target.value)}
                        onBlur={() => validarCampo('correoLogin', correoLogin)}
                        autoComplete="email"
                        aria-invalid={Boolean(errores.correoLogin)}
                        aria-describedby={errores.correoLogin && 'error-correo-login' || 'ayuda-correo-login'}
                    />
                    <AyudaCorreo id="ayuda-correo-login" valor={correoLogin} />
                    {errores.correoLogin && (
                        <span id="error-correo-login" className="texto-peligro mensaje-error-input" role="alert">
                            <strong>{errores.correoLogin}</strong>
                        </span>
                    )}
                </div>

                <div className="grupo-input">
                    <label className="label-accesible" htmlFor="password-login">Contraseña</label>
                    <CampoPassword
                        id="password-login"
                        placeholder="Contraseña de acceso"
                        valor={passwordLogin}
                        onChange={evento => actualizarPassword(evento.target.value)}
                        onBlur={() => validarCampo('passwordLogin', passwordLogin)}
                        autoComplete="current-password"
                        descripcion="Entre 4 a 10 caracteres."
                        error={errores.passwordLogin}
                    />
                </div>

                <Boton
                    type="button"
                    className="enlace-recuperar"
                    onClick={recuperarPassword}
                >
                    ¿Olvidaste tu contraseña?
                </Boton>

                {mensajeRecuperacion && (
                    <p id="recuperacion-clave" className="mensaje-estado-formulario activo error" role="status">
                        {mensajeRecuperacion}
                    </p>
                )}
                {mensajeLogin && (
                    <p id="mensaje-login" className={claseMensajeLogin} role="status">
                        <strong>{mensajeLogin}</strong>
                    </p>
                )}
                <Boton type="submit" className="boton boton-naranja boton-bloque boton-grande">Ingresar</Boton>
            </form>

            {/* Separador visual y enlace para crear una nueva cuenta */}
            <div className="divisor-formulario"><span>¿No tienes una cuenta?</span></div>
            <Link to="/registro" className="boton boton-oscuro boton-bloque boton-grande">Registrarme</Link>
        </article>
    )
}

export default LoginContenido
