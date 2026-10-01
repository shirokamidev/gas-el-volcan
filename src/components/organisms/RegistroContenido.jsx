import { Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import CabeceraAutenticacion from './CabeceraAutenticacion'
import CampoPassword from '../molecules/CampoPassword'
import Boton from '../atoms/Boton'
import AyudaCorreo from '../atoms/AyudaCorreo'

// Renderizado del formulario de inscripción a la Sucursal Virtual
function RegistroContenido({ datos, errores, mensajeRegistro, comunasDisponibles, regionesVolcan, actualizarCampo, validarCampo, handleRegistro }) {
    // Presenta mensajes específicos bajo los campos con errores
    const mostrarError = (nombre) => errores[nombre] && (
        <span id={`error-${nombre}`} className="texto-peligro mensaje-error-input" role="alert">
            <strong>{errores[nombre]}</strong>
        </span>
    )

    let descripcionRut = undefined
    if (errores.rutRegistro) descripcionRut = 'error-rutRegistro'
    return (
        <article className="tarjeta-registro">
            <CabeceraAutenticacion titulo="Formulario de registro" />
            <form id="form-registro" className="formulario-generico" onSubmit={handleRegistro} noValidate>
                {/* Sección de datos personales del solicitante */}
                <fieldset className="seccion-fieldset">
                    <legend className="titulo-legend">Datos personales</legend>
                    <div className="linea-separadora" />
                    <p className="texto-obligatorio">* Completa la información solicitada a continuación:</p>
                    <p className="texto-intro-registro"><strong>Ingresa los datos solicitados para poder crear tu cuenta en la Sucursal Virtual. Este proceso te tomará menos de 2 minutos.</strong></p>

                    <Row className="grilla-formulario g-3">
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="rut-registro" className="label-campo">RUT <span className="asterisco">*</span></label>
                                <input id="rut-registro"
                                    type="text"
                                    className={`input-campo${errores.rutRegistro && ' campo-con-error' || ''}`}
                                    placeholder="Ej: 190110222"
                                    value={datos.rutRegistro}
                                    onChange={evento => actualizarCampo('rutRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('rutRegistro')}
                                    aria-invalid={Boolean(errores.rutRegistro)}
                                    aria-describedby={descripcionRut}
                                />
                                <span className="texto-ayuda">Sin puntos ni guion.</span>
                                {mostrarError('rutRegistro')}
                            </div>
                        </Col>
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="nombre-registro" className="label-campo">Nombre <span className="asterisco">*</span></label>
                                <input id="nombre-registro"
                                    type="text"
                                    className={`input-campo${errores.nombreRegistro && ' campo-con-error' || ''}`}
                                    placeholder="Ej: Juan"
                                    value={datos.nombreRegistro}
                                    onChange={evento => actualizarCampo('nombreRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('nombreRegistro')}
                                    autoComplete="given-name"
                                    aria-invalid={Boolean(errores.nombreRegistro)}
                                />
                                {mostrarError('nombreRegistro')}
                            </div>
                        </Col>
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="apellido-p-registro" className="label-campo">Apellido Paterno <span className="asterisco">*</span></label>
                                <input id="apellido-p-registro"
                                    type="text"
                                    className="input-campo"
                                    placeholder="Ej: Pérez"
                                    value={datos.apellidoPaternoRegistro}
                                    onChange={evento => actualizarCampo('apellidoPaternoRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('apellidoPaternoRegistro')}
                                    autoComplete="family-name"
                                    aria-invalid={Boolean(errores.apellidoPaternoRegistro)}
                                />
                                {mostrarError('apellidoPaternoRegistro')}
                            </div>
                        </Col>
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="apellido-m-registro" className="label-campo">Apellido Materno (Opcional)</label>
                                <input id="apellido-m-registro"
                                    type="text"
                                    className="input-campo"
                                    placeholder="Ej: González"
                                    value={datos.apellidoMaternoRegistro}
                                    onChange={evento => actualizarCampo('apellidoMaternoRegistro', evento.target.value)}
                                />
                            </div>
                        </Col>
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="password-registro" className="label-campo">Contraseña <span className="asterisco">*</span></label>
                                <CampoPassword id="password-registro"
                                    valor={datos.passwordRegistro}
                                    onChange={evento => actualizarCampo('passwordRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('passwordRegistro')}
                                    placeholder="Contraseña de acceso"
                                    autoComplete="new-password"
                                    descripcion="Entre 4 a 10 caracteres."
                                    error={errores.passwordRegistro}
                                />
                            </div>
                        </Col>
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="password-confirm-registro" className="label-campo">Repetir Contraseña <span className="asterisco">*</span></label>
                                <CampoPassword id="password-confirm-registro"
                                    valor={datos.passwordConfirmRegistro}
                                    onChange={evento => actualizarCampo('passwordConfirmRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('passwordConfirmRegistro')}
                                    placeholder="Repetir contraseña"
                                    autoComplete="new-password"
                                    error={errores.passwordConfirmRegistro}
                                />
                            </div>
                        </Col>
                    </Row>
                </fieldset>

                {/* Sección de datos de contacto */}
                <fieldset className="seccion-fieldset espaciado-seccion">
                    <legend className="titulo-legend">Datos de contacto</legend>
                    <div className="linea-separadora" />
                    <Row className="grilla-formulario g-3">
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="telefono-registro" className="label-campo">Teléfono (Opcional)</label>
                                <input id="telefono-registro"
                                    type="tel"
                                    className={`input-campo${errores.telefonoRegistro && ' campo-con-error' || ''}`}
                                    placeholder="Ej: 912345678"
                                    value={datos.telefonoRegistro}
                                    onChange={evento => actualizarCampo('telefonoRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('telefonoRegistro')}
                                    autoComplete="tel-national"
                                    aria-invalid={Boolean(errores.telefonoRegistro)}
                                />
                                <span className="texto-ayuda">Opcional. 9 dígitos numéricos.</span>
                                {mostrarError('telefonoRegistro')}
                            </div>
                        </Col>
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="correo-registro" className="label-campo">Correo Electrónico <span className="asterisco">*</span></label>
                                <input id="correo-registro"
                                    type="email"
                                    className={`input-campo${errores.correoRegistro && ' campo-con-error' || ''}`}
                                    placeholder="E-mail"
                                    value={datos.correoRegistro}
                                    onChange={evento => actualizarCampo('correoRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('correoRegistro')}
                                    autoComplete="email"
                                    aria-invalid={Boolean(errores.correoRegistro)}
                                />
                                <AyudaCorreo valor={datos.correoRegistro} />
                                {mostrarError('correoRegistro')}
                            </div>
                        </Col>
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="correo-confirm-registro" className="label-campo">Repetir Correo <span className="asterisco">*</span></label>
                                <input id="correo-confirm-registro"
                                    type="email"
                                    className={`input-campo${errores.correoConfirmRegistro && ' campo-con-error' || ''}`}
                                    placeholder="Repetir e-mail"
                                    value={datos.correoConfirmRegistro}
                                    onChange={evento => actualizarCampo('correoConfirmRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('correoConfirmRegistro')}
                                    aria-invalid={Boolean(errores.correoConfirmRegistro)}
                                />
                                {mostrarError('correoConfirmRegistro')}
                            </div>
                        </Col>
                    </Row>
                </fieldset>

                {/* Sección correspondiente al domicilio del cliente */}
                <fieldset className="seccion-fieldset espaciado-seccion">
                    <legend className="titulo-legend">Dirección</legend>
                    <div className="linea-separadora" />
                    <Row className="grilla-formulario g-3">
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="region-registro" className="label-campo">Región <span className="asterisco">*</span></label>
                                <select id="region-registro"
                                    className={`input-campo select-campo${errores.regionRegistro && ' campo-con-error' || ''}`}
                                    value={datos.regionRegistro}
                                    onChange={evento => actualizarCampo('regionRegistro', evento.target.value)}
                                    aria-invalid={Boolean(errores.regionRegistro)}>
                                    <option value="" disabled>Seleccione región</option>
                                    {regionesVolcan.map(region => <option key={region.valor} value={region.valor}>{region.texto}</option>)}
                                </select>
                                {mostrarError('regionRegistro')}
                            </div>
                        </Col>
                        <Col xs={12} md={6}>
                            <div className="grupo-input">
                                <label htmlFor="comuna-registro" className="label-campo">Comuna <span className="asterisco">*</span></label>
                                <select id="comuna-registro"
                                    className={`input-campo select-campo${errores.comunaRegistro && ' campo-con-error' || ''}`}
                                    value={datos.comunaRegistro}
                                    onChange={evento => actualizarCampo('comunaRegistro', evento.target.value)}
                                    disabled={!datos.regionRegistro}
                                    aria-invalid={Boolean(errores.comunaRegistro)}>
                                    <option value="" disabled>Seleccione comuna</option>
                                    {comunasDisponibles.map(comuna => <option key={comuna.valor} value={comuna.valor}>{comuna.texto}</option>)}
                                </select>
                                {mostrarError('comunaRegistro')}
                            </div>
                        </Col>
                        <Col xs={12}>
                            <div className="grupo-input">
                                <label htmlFor="calle-registro" className="label-campo">Calle y Número <span className="asterisco">*</span></label>
                                <input id="calle-registro"
                                    type="text"
                                    className={`input-campo${errores.calleRegistro && ' campo-con-error' || ''}`}
                                    placeholder="Calle Volcán 125"
                                    value={datos.calleRegistro}
                                    onChange={evento => actualizarCampo('calleRegistro', evento.target.value)}
                                    onBlur={() => validarCampo('calleRegistro')}
                                    autoComplete="street-address"
                                    aria-invalid={Boolean(errores.calleRegistro)}
                                />
                                <span className="texto-ayuda">Obligatorio. Máximo 300 caracteres.</span>
                                {mostrarError('calleRegistro')}
                            </div>
                        </Col>
                    </Row>
                </fieldset>

                {/* Ayuda para completar el registro */}
                <div className="caja-informacion">
                    <h4 className="titulo-info">¿Por qué solicitamos estos datos?</h4>
                    <p className="texto-info">No es de curiosos, estos datos nos ayudan a entregarte una mejor y más personalizada experiencia. ¡Muchas gracias!</p>
                </div>

                {/* Aceptación de términos y privacidad */}
                <div className="grupo-terminos-registro">
                    <div className="grupo-checkbox">
                        <input type="checkbox" id="terminos-registro" checked={datos.terminosRegistro} onChange={evento => actualizarCampo('terminosRegistro', evento.target.checked)} aria-invalid={Boolean(errores.terminosRegistro)} aria-describedby={errores.terminosRegistro && 'error-terminosRegistro' || undefined} />
                        <label htmlFor="terminos-registro">Acepto los <Link to="/legales#terminos">términos y condiciones</Link> y la <Link to="/legales#privacidad">política de privacidad</Link>.</label>
                    </div>
                    {mostrarError('terminosRegistro')}
                </div>
                {mensajeRegistro && (
                    <p id="mensaje-registro" className="mensaje-estado-formulario error activo" role="alert">
                        <strong>{mensajeRegistro}</strong>
                    </p>
                )}

                {/* Botones de navegación y confirmación del registro */}
                <div className="acciones-registro">
                    <Link to="/login" className="enlace-volver-login">← Volver a Iniciar Sesión</Link>
                    <Boton type="submit" className="boton boton-naranja boton-grande">Continuar</Boton>
                </div>
            </form>
        </article>
    )
}

export default RegistroContenido
