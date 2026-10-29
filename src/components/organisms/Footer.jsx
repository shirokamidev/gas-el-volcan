import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { validarCorreoPermitido } from '../../utils/validacionesPersonales'
import { useAuth } from '../../hooks/useAuth'
import AyudaCorreo from '../atoms/AyudaCorreo'
import { mensajePreferencia } from '../../utils/mensajesPreferencias'

import visaIcon from '../../assets/images/pagos/visa.svg'
import masterIcon from '../../assets/images/pagos/mastercard.svg'
import amexIcon from '../../assets/images/pagos/amex.svg'

// Pie de página de la tienda
const Footer = () => {
    const { usuarioActual, actualizarPerfil } = useAuth()
    const formulario = useRef(null)
    const [correo, setCorreo] = useState('')
    const [mensajeSuscripcion, setMensajeSuscripcion] = useState('')
    const [preferenciaGuardada, setPreferenciaGuardada] = useState(false)
    const { pathname, search, hash } = useLocation()

    // Limpia la suscripción al cambiar de página
    useEffect(() => {
        setCorreo('')
        setMensajeSuscripcion('')
        setPreferenciaGuardada(false)
    }, [pathname, search, hash])

    useEffect(() => {
        function ocultarAviso(evento) {
            if (formulario.current && !formulario.current.contains(evento.target)) {
                setMensajeSuscripcion('')
            }
        }
        document.addEventListener('pointerdown', ocultarAviso)
        return () => document.removeEventListener('pointerdown', ocultarAviso)
    }, [])

    async function suscribir(evento) {
        evento.preventDefault()
        setPreferenciaGuardada(false)
        const error = validarCorreoPermitido(correo)
        if (error) {
            let mensaje = error
            if (!correo.trim()) {
                mensaje = 'Ingresa tu correo para recibir nuestras novedades, ofertas y promociones.'
            }
            setMensajeSuscripcion(mensaje)
            return
        }
        setMensajeSuscripcion('')
        if (!usuarioActual || usuarioActual.correo.toLowerCase() !== correo.trim().toLowerCase()) {
            setMensajeSuscripcion('Inicia sesión con este correo para activar las novedades.')
            return
        }
        const resultado = await actualizarPerfil({ novedades: true })
        if (!resultado.exito) {
            setMensajeSuscripcion(resultado.mensaje)
            return
        }
        setPreferenciaGuardada(true)
        setMensajeSuscripcion(mensajePreferencia(true))
    }

    function cambiarCorreo(evento) {
        const valor = evento.target.value
        setPreferenciaGuardada(false)
        setCorreo(valor)
        if (!valor.trim()) {
            setMensajeSuscripcion('')
            return
        }
        setMensajeSuscripcion(validarCorreoPermitido(valor))
    }

    let claseMensaje = 'mensaje-estado-formulario error mensaje-suscripcion activo'
    let rolMensaje = 'alert'
    if (preferenciaGuardada) {
        claseMensaje = 'mensaje-estado-formulario exito mensaje-suscripcion activo'
        rolMensaje = 'status'
    }
    const mostrarAyudaCorreo = correo.includes('@') && Boolean(validarCorreoPermitido(correo))

    return (
        <footer className="pie-pagina bg-volcan-oscuro">
            <div className="contenedor">
                {/* Enlaces del pie con la grilla corporativa original */}
                <div className="grilla-pie">
                    <div className="pie-columna">
                        <h6 className="fw-bold text-white">Nuestra Empresa</h6>
                        <ul className="list-unstyled mb-0">
                            <li><Link to="/nosotros#quienes-somos">Historia</Link></li>
                            <li><Link to="/nosotros#mision-vision">Misión y Visión</Link></li>
                        </ul>
                    </div>

                    <div className="pie-columna">
                        <h6 className="fw-bold text-white">Atención al Cliente</h6>
                        <ul className="list-unstyled mb-0">
                            <li><Link to="/contacto#contacto">Contacto y Soporte</Link></li>
                            <li><Link to="/contacto#faq">Preguntas Frecuentes</Link></li>
                        </ul>
                    </div>

                    <div className="pie-columna">
                        <h6 className="fw-bold text-white">Sucursal Virtual</h6>
                        <ul className="list-unstyled mb-0">
                            <li><Link to="/login">Iniciar Sesión</Link></li>
                            <li><Link to="/registro">Registrarse</Link></li>
                            <li><Link to="/rastreo">Rastrear pedido</Link></li>
                        </ul>
                    </div>

                    <div className="pie-columna">
                        <h6 className="fw-bold text-white">Términos y Condiciones</h6>
                        <ul className="list-unstyled mb-0">
                            <li><Link to="/legales#terminos">Términos del Servicio</Link></li>
                            <li><Link to="/legales#privacidad">Política de Privacidad</Link></li>
                        </ul>
                    </div>

                    <div className="pie-columna pie-boletin">
                        {/* Formulario de suscripción a novedades */}
                        <h6 className="fw-bold text-white titulo-boletin">Guarda tu preferencia para recibir novedades.</h6>
                        <form className="buscador-footer" ref={formulario} onSubmit={suscribir} noValidate>
                            <input
                                type="email"
                                value={correo}
                                onChange={cambiarCorreo}
                                placeholder="Ingresa tu correo"
                                aria-label="Correo para recibir ofertas"
                                aria-invalid={Boolean(mensajeSuscripcion) && !preferenciaGuardada}
                                aria-describedby={mensajeSuscripcion && 'aviso-suscripcion' || mostrarAyudaCorreo && 'ayuda-correo-suscripcion' || undefined}
                            />
                            {mostrarAyudaCorreo && <AyudaCorreo valor={correo} id="ayuda-correo-suscripcion" />}
                            {mensajeSuscripcion && (
                                <p id="aviso-suscripcion" role={rolMensaje} className={claseMensaje}>
                                    {mensajeSuscripcion}
                                </p>
                            )}
                            <button type="submit" className="boton boton-naranja">Suscríbete</button>
                        </form>

                        <h6 className="fw-bold text-white titulo-medios-pago">Medios de Pago</h6>
                        <div className="pie-pagos">
                            <img src={visaIcon} alt="Visa" className="pago-icono" />
                            <img src={masterIcon} alt="Mastercard" className="pago-icono" />
                            <img src={amexIcon} alt="Amex" className="pago-icono" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Declaración de derechos de autor */}
            <div className="pie-copyright mt-4">
                <div className="contenedor">
                    <p className="mb-0 text-center">&copy; 2026 Distribuidora de Gas El Volcán. Chillán, Región de Ñuble.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
