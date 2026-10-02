import { useEffect, useState } from 'react'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import AdminContactosContenido from '../components/organisms/AdminContactosContenido'
import { listarContactos, detalleContacto, responderContacto } from '../services/contactosLocales'

// Gestiona la bandeja y el envío de respuestas administrativas.
function AdminContactosContainer() {
    const [contactos, setContactos] = useState([])
    const [busqueda, setBusqueda] = useState('')
    const [estado, setEstado] = useState('')
    const [detalle, setDetalle] = useState(null)
    const [respuesta, setRespuesta] = useState('')
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [cargando, setCargando] = useState(true)
    const [guardando, setGuardando] = useState(false)

    // Recupera los mensajes guardados en la almacenamiento local.
    async function cargar() {
        setCargando(true)
        setError('')
        try {
            setContactos(await listarContactos())
        } catch (error) {
            setError(error.message)
        } finally {
            setCargando(false)
        }
    }

    useEffect(() => {
        cargar()
    }, [])

    const filtrados = contactos.filter(contacto => {
        const texto = [contacto.nombre, contacto.correo, contacto.asunto, contacto.mensaje].join(' ').toLowerCase()
        return texto.includes(busqueda.trim().toLowerCase()) && (!estado || contacto.estado === estado)
    })

    // Abre el detalle de la consulta seleccionada.
    async function seleccionar(id) {
        if (guardando) return
        setError('')
        setMensaje('')
        setRespuesta('')
        if (detalle && detalle.id === id) {
            setDetalle(null)
            return
        }
        try {
            setDetalle(await detalleContacto(id))
        } catch (error) {
            setDetalle(null)
            setError(error.message)
        }
    }

    // Valida y registra una respuesta sin enviar correos externos.
    async function guardar(evento) {
        evento.preventDefault()
        if (!detalle || guardando) return
        setError('')
        setMensaje('')
        if (!respuesta.trim() || respuesta.trim().length > 2000) {
            setError('Ingresa una respuesta de entre 1 y 2000 caracteres.')
            return
        }
        setGuardando(true)
        try {
            const actualizado = await responderContacto(detalle.id, respuesta.trim())
            setDetalle(actualizado)
            setContactos(actuales => actuales.map(contacto => {
                if (contacto.id === actualizado.id) return actualizado
                return contacto
            }))
            setRespuesta('')
            setMensaje('Respuesta registrada correctamente. El remitente podrá consultarla con su código en este navegador.')
        } catch (error) {
            setError(error.message)
        } finally {
            setGuardando(false)
        }
    }

    return (
        <LayoutAdmin titulo="Mensajes de contacto" descripcion="Consulta y responde los mensajes enviados desde la tienda.">
        <AdminContactosContenido
            contactos={contactos}
            filtrados={filtrados}
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            estado={estado}
            setEstado={setEstado}
            detalle={detalle}
            seleccionar={seleccionar}
            respuesta={respuesta}
            setRespuesta={setRespuesta}
            guardar={guardar}
            mensaje={mensaje}
            error={error}
            cargando={cargando}
            guardando={guardando}
            cargar={cargar}
        />
        </LayoutAdmin>
    )
}

export default AdminContactosContainer
