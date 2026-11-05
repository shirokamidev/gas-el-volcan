import { crearContacto, consultarContacto } from '../services/contactosLocales'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { validarFormularioContacto, validarCodigoContacto } from '../utils/validacionesContacto'
import ContactoContenido from '../components/organisms/ContactoContenido'

// Valores iniciales de los campos del formulario de contacto
const camposIniciales = {
    nombre: '',
    correo: '',
    telefono: '',
    asunto: '',
    mensaje: ''
}

// Formulario y datos de contacto
const ContactoContainer = () => {
    const [campos, setCampos] = useState(camposIniciales)
    const [visitados, setVisitados] = useState({})
    const [intentoEnvio, setIntentoEnvio] = useState(false)
    const [estadoEnvio, setEstadoEnvio] = useState('')
    const [codigoCreado, setCodigoCreado] = useState('')
    const [codigoConsulta, setCodigoConsulta] = useState('')
    const [consulta, setConsulta] = useState(null)
    const [errorConsulta, setErrorConsulta] = useState('')
    const [intentoConsulta, setIntentoConsulta] = useState(false)
    const [errorCodigo, setErrorCodigo] = useState('')
    const [enviando, setEnviando] = useState(false)
    const [consultando, setConsultando] = useState(false)

    const ubicacion = useLocation()

    // Desplaza la vista a la sección indicada desde el pie de página
    useEffect(() => {
        if (ubicacion.hash !== '#contacto' && ubicacion.hash !== '#faq') return

        const seccion = ubicacion.hash.slice(1)
        const animacion = requestAnimationFrame(() => {
            document.getElementById(seccion) && document.getElementById(seccion).scrollIntoView({ behavior: 'smooth', block: 'start' })
        })

        return () => cancelAnimationFrame(animacion)
    }, [ubicacion.hash, ubicacion.key])

    // Recupera los errores del formulario utilizando las validaciones compartidas
    const errores = validarFormularioContacto(campos)
    const mostrarError = (campo) => {
        if (visitados[campo] || intentoEnvio) return errores[campo]
        return ''
    }

    // Actualiza los datos del campo y limpia el mensaje del último intento
    const manejarCambio = (evento) => {
        const { name, value } = evento.target
        setCampos(actuales => ({ ...actuales, [name]: value }))
        setVisitados(actuales => ({ ...actuales, [name]: true }))
        setEstadoEnvio('')
    }

    // Oculta los avisos al salir del campo sin borrar lo escrito
    const marcarVisitado = () => {
        setVisitados({})
        setIntentoEnvio(false)
        setEstadoEnvio('')
    }

    // Comprueba los campos antes de preparar el envío del mensaje
    const manejarEnvio = async (evento) => {
        evento.preventDefault()
        if (enviando) return
        setIntentoEnvio(true)

        if (Object.values(errores).some(error => error !== '')) {
            setEstadoEnvio('error')
            return
        }

        setEnviando(true)
        try {
            const resultado = await crearContacto(campos)
            setCodigoCreado(resultado.codigo)
            setCodigoConsulta(resultado.codigo)
            setIntentoConsulta(false)
            setErrorCodigo('')
            setConsulta(null)
            setErrorConsulta('')
        } catch (error) {
            setEstadoEnvio('errorEnvio')
            return
        } finally {
            setEnviando(false)
        }
        setEstadoEnvio('exito')
        setCampos(camposIniciales)
        setVisitados({})
        setIntentoEnvio(false)
    }

    // Actualiza el código y limpia el resultado anterior
    function manejarCambioCodigo(evento) {
        const codigo = evento.target.value
        setCodigoConsulta(codigo)
        setConsulta(null)
        setErrorConsulta('')

        if (intentoConsulta) {
            setErrorCodigo(validarCodigoContacto(codigo))
        }
    }

    // Consulta el estado y la respuesta sin utilizar un servicio de correo
    async function manejarConsulta(evento) {
        evento.preventDefault()
        if (consultando) return
        setErrorConsulta('')
        setConsulta(null)
        setIntentoConsulta(true)
        const errorValidacion = validarCodigoContacto(codigoConsulta)
        setErrorCodigo(errorValidacion)

        if (errorValidacion) {
            return
        }
        setConsultando(true)
        try {
            setConsulta(await consultarContacto(codigoConsulta.trim()))
        } catch (error) {
            if (error.estado === 404) {
                setErrorConsulta('No se encontró una consulta con ese código.')
            } else {
                setErrorConsulta('No se pudo consultar el mensaje. Intenta nuevamente.')
            }
        } finally {
            setConsultando(false)
        }
    }

    return (
        <ContactoContenido
            codigoCreado={codigoCreado}
            codigoConsulta={codigoConsulta}
            manejarCambioCodigo={manejarCambioCodigo}
            errorCodigo={errorCodigo}
            consulta={consulta}
            errorConsulta={errorConsulta}
            manejarConsulta={manejarConsulta}
            enviando={enviando}
            consultando={consultando}
            campos={campos}
            estadoEnvio={estadoEnvio}
            mostrarError={mostrarError}
            manejarCambio={manejarCambio}
            marcarVisitado={marcarVisitado}
            manejarEnvio={manejarEnvio}
        />
    )
}

export default ContactoContainer
