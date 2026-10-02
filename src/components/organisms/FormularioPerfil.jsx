import { useState } from 'react'
import { validarRutRegistro } from '../../utils/validacionesAutenticacion'
import { Link } from 'react-router-dom'
import AyudaCorreo from '../atoms/AyudaCorreo'
import CampoImagenAdmin from '../molecules/CampoImagenAdmin'
import { validarNombrePersona, validarApellidoPersona, validarCorreoPermitido, validarTelefonoPersona } from '../../utils/validacionesPersonales'

// Edición de datos personales
function FormularioPerfil({ usuario, alGuardar, administrativo = false }) {
    const [datos, setDatos] = useState({
        nombre: usuario.nombre || '',
        apellidoPaterno: usuario.apellidoPaterno || '',
        apellidoMaterno: usuario.apellidoMaterno || '',
        telefono: usuario.telefono || '',
        correo: usuario.correo || '',
        rut: usuario.rut || '',
        imagenUsuario: usuario.imagenUsuario || ''
    })
    const [errores, setErrores] = useState({})
    const [mensaje, setMensaje] = useState('')
    const [guardadoCorrecto, setGuardadoCorrecto] = useState(false)
    const [cargandoImagen, setCargandoImagen] = useState(false)
    const [guardando, setGuardando] = useState(false)

    function validarCampo(campo, valor) {
        if (campo === 'nombre') return validarNombrePersona(valor)
        if (campo === 'apellidoPaterno') return validarApellidoPersona(valor)
        if (campo === 'apellidoMaterno') return validarApellidoPersona(valor, 'materno', false)
        if (campo === 'telefono') return validarTelefonoPersona(valor)
        if (administrativo && campo === 'correo') return validarCorreoPermitido(valor)
        if (administrativo && campo === 'rut' && valor !== usuario.rut) return validarRutRegistro(valor)
        return ''
    }

    function cambiar(campo, valor) {
        setDatos(actuales => ({ ...actuales, [campo]: valor }))
        setErrores(actuales => ({ ...actuales, [campo]: validarCampo(campo, valor) }))
        setMensaje('')
        setGuardadoCorrecto(false)
    }

    async function guardar(evento) {
        evento.preventDefault()
        if (cargandoImagen || guardando) return
        const campos = ['nombre', 'apellidoPaterno', 'apellidoMaterno', 'telefono']
        if (administrativo) campos.push('correo', 'rut')
        const erroresActuales = {}
        campos.forEach(campo => {
            erroresActuales[campo] = validarCampo(campo, datos[campo])
        })
        setErrores(erroresActuales)
        if (Object.values(erroresActuales).some(Boolean)) {
            setMensaje('Revisa los campos marcados antes de enviar.')
            return
        }
        const cambios = {
            nombre: datos.nombre.trim(),
            apellidoPaterno: datos.apellidoPaterno.trim(),
            apellidoMaterno: datos.apellidoMaterno.trim(),
            telefono: datos.telefono.trim()
        }
        if (administrativo) {
            cambios.correo = datos.correo.trim()
            cambios.rut = datos.rut.trim().toUpperCase()
        }
        if (datos.imagenUsuario !== (usuario.imagenUsuario || '')) {
            cambios.imagenUsuario = datos.imagenUsuario
        }
        setGuardando(true)
        try {
            const resultado = await alGuardar(cambios)
            setMensaje(resultado.mensaje)
            setGuardadoCorrecto(resultado.exito !== false)
        } finally {
            setGuardando(false)
        }
    }

    let claseMensaje = 'cuenta-mensaje-exito'
    if (mensaje === 'Revisa los campos marcados antes de enviar.' || !guardadoCorrecto) {
        claseMensaje = 'mensaje-error-rectangulo'
    }
    let titulo = 'Datos personales'
    if (administrativo) titulo = 'Mi perfil administrativo'
    return (
        <section className="cuenta-seccion">
            <div className="cuenta-titulo">
                <h1>{titulo}</h1>
                <p>Actualiza los datos de contacto de tu cuenta.</p>
            </div>
            <form className="formulario-nuevo formulario-perfil" onSubmit={guardar} noValidate>
                <CampoImagenAdmin perfil imagen={datos.imagenUsuario} cambiar={valor => cambiar('imagenUsuario', valor)} alCargar={setCargandoImagen} deshabilitado={guardando} />
                <div className="formulario-grilla">
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-nombre">Nombre <span className="asterisco-obligatorio">*</span></label>
                        <input id="perfil-nombre" value={datos.nombre} onChange={evento => cambiar('nombre', evento.target.value)} aria-invalid={Boolean(errores.nombre)} required />
                        {errores.nombre && <small className="error-nuevo" role="alert">{errores.nombre}</small>}
                    </div>
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-apellido-p">Apellido paterno <span className="asterisco-obligatorio">*</span></label>
                        <input id="perfil-apellido-p" value={datos.apellidoPaterno} onChange={evento => cambiar('apellidoPaterno', evento.target.value)} aria-invalid={Boolean(errores.apellidoPaterno)} required />
                        {errores.apellidoPaterno && <small className="error-nuevo" role="alert">{errores.apellidoPaterno}</small>}
                    </div>
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-apellido-m">Apellido materno (opcional)</label>
                        <input id="perfil-apellido-m" value={datos.apellidoMaterno} onChange={evento => cambiar('apellidoMaterno', evento.target.value)} aria-invalid={Boolean(errores.apellidoMaterno)} />
                        {errores.apellidoMaterno && <small className="error-nuevo" role="alert">{errores.apellidoMaterno}</small>}
                    </div>
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-telefono">Teléfono (opcional)</label>
                        <input id="perfil-telefono" type="tel" inputMode="numeric" maxLength={9} value={datos.telefono} onChange={evento => cambiar('telefono', evento.target.value)} aria-invalid={Boolean(errores.telefono)} placeholder="912345678" />
                        {errores.telefono && <small className="error-nuevo" role="alert">{errores.telefono}</small>}
                    </div>
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-rut">RUT <span className="asterisco-obligatorio">*</span></label>
                        <input id="perfil-rut" value={datos.rut} onChange={evento => cambiar('rut', evento.target.value)} aria-invalid={Boolean(errores.rut)} disabled={!administrativo} readOnly={!administrativo} />
                        {!administrativo && <small className="cuenta-ayuda-campo">Para cambiar tu RUT, escríbenos desde <Link to="/contacto">Contacto</Link>.</small>}
                        {errores.rut && <small className="error-nuevo" role="alert">{errores.rut}</small>}
                    </div>
                    <div className="cuenta-campo">
                        <label htmlFor="perfil-correo">Correo electrónico <span className="asterisco-obligatorio">*</span></label>
                        <input id="perfil-correo" type="email" value={datos.correo} onChange={evento => cambiar('correo', evento.target.value)} aria-invalid={Boolean(errores.correo)} aria-describedby={administrativo && 'perfil-correo-ayuda perfil-correo-error' || undefined} disabled={!administrativo} readOnly={!administrativo} required />
                        {administrativo && <AyudaCorreo id="perfil-correo-ayuda" valor={datos.correo} />}
                        {!administrativo && <small className="cuenta-ayuda-campo">Para cambiar tu correo, escríbenos desde <Link to="/contacto">Contacto</Link>.</small>}
                        {errores.correo && <small id="perfil-correo-error" className="error-nuevo" role="alert">{errores.correo}</small>}
                    </div>
                </div>
                {mensaje === 'Revisa los campos marcados antes de enviar.' && (
                    <p className={claseMensaje} role="alert">{mensaje}</p>
                )}
                {mensaje && mensaje !== 'Revisa los campos marcados antes de enviar.' && (
                    <p className={claseMensaje} role="status">{mensaje}</p>
                )}
                <button className="boton boton-naranja" type="submit" disabled={cargandoImagen || guardando}>GUARDAR CAMBIOS</button>
            </form>
        </section>
    )
}

export default FormularioPerfil
