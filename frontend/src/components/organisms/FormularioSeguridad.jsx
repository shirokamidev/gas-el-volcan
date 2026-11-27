import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validarPasswordLogin } from '../../utils/validacionesAutenticacion'

// Cambio de contraseña y cierre de cuenta
function FormularioSeguridad({ onCambiar, onEliminar, permitirEliminar = false }) {
    const [actual, setActual] = useState('')
    const [nueva, setNueva] = useState('')
    const [confirmacion, setConfirmacion] = useState('')
    const [claveEliminar, setClaveEliminar] = useState('')
    const [errores, setErrores] = useState({})
    const [mensaje, setMensaje] = useState('')
    const [guardadoCorrecto, setGuardadoCorrecto] = useState(false)
    const [accionMensaje, setAccionMensaje] = useState('')
    const navigate = useNavigate()

    function limpiarError(campo) {
        setErrores(anteriores => ({ ...anteriores, [campo]: '' }))
        setMensaje('')
        setAccionMensaje('')
        setGuardadoCorrecto(false)
    }

    async function cambiar(evento) {
        evento.preventDefault()
        setAccionMensaje('cambiar')
        setGuardadoCorrecto(false)
        const erroresActuales = {}
        if (!actual) erroresActuales.actual = 'La contraseña actual es obligatoria.'
        const errorNueva = validarPasswordLogin(nueva)
        if (errorNueva) erroresActuales.nueva = errorNueva
        if (!confirmacion) erroresActuales.confirmacion = 'Debe confirmar la nueva contraseña.'
        if (nueva && confirmacion && nueva !== confirmacion) {
            erroresActuales.confirmacion = 'Las contraseñas nuevas no coinciden.'
        }
        setErrores(erroresActuales)
        if (Object.keys(erroresActuales).length) {
            setMensaje('Revisa los campos marcados antes de enviar.')
            return
        }
        const resultado = await onCambiar(actual, nueva)
        setMensaje(resultado.mensaje)
        setGuardadoCorrecto(resultado.exito === true)
        if (resultado.exito) {
            setActual('')
            setNueva('')
            setConfirmacion('')
        }
    }

    async function eliminar(evento) {
        evento.preventDefault()
        setAccionMensaje('eliminar')
        setGuardadoCorrecto(false)
        if (!claveEliminar) {
            setErrores(anteriores => ({ ...anteriores, eliminar: 'La contraseña es obligatoria.' }))
            setMensaje('Revisa los campos marcados antes de enviar.')
            return
        }
        if (!window.confirm('¿Quieres eliminar esta cuenta? Esta acción no se puede deshacer.')) return
        const resultado = await onEliminar(claveEliminar)
        setMensaje(resultado.mensaje)
        setGuardadoCorrecto(resultado.exito === true)
        if (resultado.exito) navigate('/', { replace: true })
    }

    let claseMensaje = 'cuenta-mensaje-exito'
    if (mensaje === 'Revisa los campos marcados antes de enviar.' || !guardadoCorrecto) {
        claseMensaje = 'mensaje-error-rectangulo'
    }
    return (
        <section className="cuenta-seccion">
            <div className="cuenta-titulo">
                <h1>Contraseña y seguridad</h1>
                <p>Utiliza una contraseña exclusiva que puedas recordar.</p>
            </div>
            <form className="formulario-nuevo cuenta-formulario-contrasena" onSubmit={cambiar} noValidate>
                <div className="cuenta-campo">
                    <label htmlFor="clave-actual">Contraseña actual <span className="asterisco-obligatorio">*</span></label>
                    <input id="clave-actual" type="password" value={actual} autoComplete="current-password" aria-invalid={Boolean(errores.actual)} onChange={evento => { setActual(evento.target.value); limpiarError('actual') }} />
                    {errores.actual && <small className="error-nuevo" role="alert">{errores.actual}</small>}
                </div>
                <div className="cuenta-campo">
                    <label htmlFor="clave-nueva">Nueva contraseña <span className="asterisco-obligatorio">*</span></label>
                    <input id="clave-nueva" type="password" value={nueva} autoComplete="new-password" aria-invalid={Boolean(errores.nueva)} onChange={evento => { setNueva(evento.target.value); limpiarError('nueva') }} />
                    {errores.nueva && <small className="error-nuevo" role="alert">{errores.nueva}</small>}
                </div>
                <div className="cuenta-campo">
                    <label htmlFor="clave-confirmar">Confirmar nueva contraseña <span className="asterisco-obligatorio">*</span></label>
                    <input id="clave-confirmar" type="password" value={confirmacion} autoComplete="new-password" aria-invalid={Boolean(errores.confirmacion)} onChange={evento => { setConfirmacion(evento.target.value); limpiarError('confirmacion') }} />
                    {errores.confirmacion && <small className="error-nuevo" role="alert">{errores.confirmacion}</small>}
                </div>
                {mensaje === 'Revisa los campos marcados antes de enviar.' &&
                    accionMensaje === 'cambiar' && (
                        <p className={claseMensaje} role="alert">{mensaje}</p>
                    )}
                {mensaje && mensaje !== 'Revisa los campos marcados antes de enviar.' && accionMensaje === 'cambiar' && (
                    <p className={claseMensaje} role="status">{mensaje}</p>
                )}
                <button type="submit" className="boton boton-azul">ACTUALIZAR CONTRASEÑA</button>
            </form>
            {permitirEliminar && (
                <div className="cuenta-eliminar">
                    <h2>Eliminar tu cuenta</h2>
                    <p>Los pedidos registrados se conservan en el historial administrativo local.</p>
                    <form onSubmit={eliminar} noValidate>
                        <div className="cuenta-campo">
                            <label htmlFor="clave-eliminar">Contraseña para confirmar <span className="asterisco-obligatorio">*</span></label>
                            <input id="clave-eliminar" type="password" placeholder="Ingresa tu contraseña" autoComplete="current-password" value={claveEliminar} aria-invalid={Boolean(errores.eliminar)} onChange={evento => { setClaveEliminar(evento.target.value); limpiarError('eliminar') }} />
                            {errores.eliminar && <small className="error-nuevo" role="alert">{errores.eliminar}</small>}
                        </div>
                        {mensaje === 'Revisa los campos marcados antes de enviar.' &&
                            accionMensaje === 'eliminar' && (
                                <p className={claseMensaje} role="alert">{mensaje}</p>
                            )}
                        {mensaje && mensaje !== 'Revisa los campos marcados antes de enviar.' && accionMensaje === 'eliminar' && (
                            <p className={claseMensaje} role="status">{mensaje}</p>
                        )}
                        <button type="submit" className="boton boton-rojo-nuevo">ELIMINAR CUENTA</button>
                    </form>
                </div>
            )}

        </section>
    )
}

export default FormularioSeguridad
