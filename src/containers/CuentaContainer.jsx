import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import CuentaContenido from '../components/organisms/CuentaContenido'
import { useAuth } from '../hooks/useAuth'
import { useOrdenes } from '../context/OrdenesContext'
import { diccionarioComunas, regionesVolcan } from '../data/sucursalesData'
import { mensajePreferencia } from '../utils/mensajesPreferencias'
import { leerArreglo, guardarArreglo } from '../services/almacenamientoDatos'

function CuentaContainer() {
    const { usuarioActual, actualizarPerfil, cambiarPassword, eliminarCuenta } = useAuth()
    const { ordenes } = useOrdenes()
    const { seccion } = useParams()
    const [parametros] = useSearchParams()
    const [mensaje, setMensaje] = useState('')
    const [erroresDireccion, setErroresDireccion] = useState({})
    const [mostrarAvisoDireccion, setMostrarAvisoDireccion] = useState(false)
    const [editandoDireccion, setEditandoDireccion] = useState(false)
    const [direccion, setDireccion] = useState({
        region: usuarioActual.region || '',
        comuna: usuarioActual.comuna || '',
        calle: usuarioActual.direccion || '',
        referencia: ''
    })
    const [direcciones, setDirecciones] = useState(() => {
        let iniciales = []
        if (usuarioActual.direccion) {
            iniciales = [{
                id: 1,
                region: usuarioActual.region,
                comuna: usuarioActual.comuna,
                calle: usuarioActual.direccion,
                referencia: ''
            }]
        }
        return leerArreglo(`direccionesVolcan-${usuarioActual.id}`, iniciales).slice(0, 1)
    })
    const [preferencia, setPreferencia] = useState(() => {
        if (typeof usuarioActual.novedades === 'boolean') return usuarioActual.novedades
        return localStorage.getItem(`novedadesVolcan-${usuarioActual.id}`) === 'si'
    })
    const [preferenciaGuardada, setPreferenciaGuardada] = useState(false)
    useEffect(() => {
        if (typeof usuarioActual.novedades === 'boolean') setPreferencia(usuarioActual.novedades)
    }, [usuarioActual.novedades])
    const [pedidoAbierto, setPedidoAbierto] = useState(parametros.get('pedido') || '')
    const [comprobanteAbierto, setComprobanteAbierto] = useState('')
    const comunas = diccionarioComunas[direccion.region] || []
    const primerNombre = usuarioActual.nombre.trim().split(/\s+/)[0]
    const pedidosCliente = ordenes.filter(orden => {
        if (!orden) return false
        if (orden.usuarioId !== undefined && orden.usuarioId !== null) {
            return String(orden.usuarioId) === String(usuarioActual.id)
        }
        return orden.rut === usuarioActual.rut && orden.correo === usuarioActual.correo
    })

    useEffect(() => {
        setMensaje('')
        setPreferenciaGuardada(false)
        setErroresDireccion({})
        setMostrarAvisoDireccion(false)
    }, [seccion])

    function cambiarDireccion(campo, valor) {
        setDireccion(actual => {
            const siguiente = { ...actual, [campo]: valor }
            if (campo === 'region') siguiente.comuna = ''
            return siguiente
        })
        setErroresDireccion(actual => ({ ...actual, [campo]: '' }))
        setMostrarAvisoDireccion(false)
        setMensaje('')
    }

    function comenzarEdicionDireccion() {
        if (!direcciones.length) return
        const guardada = direcciones[0]
        setDireccion({ ...guardada })
        setEditandoDireccion(true)
        setMostrarAvisoDireccion(false)
        setErroresDireccion({})
        setMensaje('')
    }

    function guardarDireccion(evento) {
        evento.preventDefault()
        const errores = {}
        if (!direccion.region) errores.region = 'Debe seleccionar una región.'
        if (!direccion.comuna || !comunas.some(item => item.valor === direccion.comuna)) {
            errores.comuna = 'Debe seleccionar una comuna.'
        }
        if (!direccion.calle.trim()) errores.calle = 'La dirección es obligatoria.'
        setErroresDireccion(errores)
        setMostrarAvisoDireccion(Object.keys(errores).length > 0)
        if (Object.keys(errores).length) {
            setMensaje('Revisa los campos marcados antes de guardar.')
            return
        }

        // La cuenta solo puede guardar una dirección de despacho activa
        const guardada = { ...direccion, id: 1, calle: direccion.calle.trim() }
        if (!guardarArreglo(`direccionesVolcan-${usuarioActual.id}`, [guardada])) {
            setMensaje('No se pudo guardar la dirección.')
            return
        }
        const resultado = actualizarPerfil({
            direccion: guardada.calle,
            region: guardada.region,
            comuna: guardada.comuna
        })
        if (!resultado.exito) {
            setMensaje(resultado.mensaje)
            return
        }
        setDirecciones([guardada])
        setMostrarAvisoDireccion(false)
        setEditandoDireccion(false)
        setMensaje('Dirección actualizada correctamente.')
    }

    function quitarDireccion() {
        if (!guardarArreglo(`direccionesVolcan-${usuarioActual.id}`, [])) {
            setMensaje('No se pudo eliminar la dirección.')
            return
        }
        actualizarPerfil({ direccion: '', region: '', comuna: '' })
        setDirecciones([])
        setDireccion({ region: '', comuna: '', calle: '', referencia: '' })
        setEditandoDireccion(false)
        setErroresDireccion({})
        setMostrarAvisoDireccion(false)
        setMensaje('Dirección eliminada. Puedes registrar una nueva.')
    }

    function cambiarPreferencia(valor) {
        setPreferencia(valor)
        setPreferenciaGuardada(false)
        setMensaje('')
    }

    function guardarPreferencias(evento) {
        evento.preventDefault()
        const resultado = actualizarPerfil({ novedades: preferencia })
        setPreferenciaGuardada(resultado.exito)
        if (resultado.exito) {
            setMensaje(mensajePreferencia(preferencia))
        } else {
            setMensaje(resultado.mensaje)
        }
    }

    function alternarPedido(numero) {
        setComprobanteAbierto('')
        if (pedidoAbierto === numero) {
            setPedidoAbierto('')
            return
        }
        setPedidoAbierto(numero)
    }

    function alternarComprobante(numero) {
        setPedidoAbierto('')
        if (comprobanteAbierto === numero) {
            setComprobanteAbierto('')
            return
        }
        setComprobanteAbierto(numero)
    }

    function textoPedido(numero) {
        if (pedidoAbierto === numero) return 'Ocultar detalle'
        return 'Ver detalle'
    }

    return (
        <CuentaContenido
            seccion={seccion}
            primerNombre={primerNombre}
            usuarioActual={usuarioActual}
            actualizarPerfil={actualizarPerfil}
            cambiarPassword={cambiarPassword}
            eliminarCuenta={eliminarCuenta}
            direcciones={direcciones}
            direccion={direccion}
            cambiarDireccion={cambiarDireccion}
            comunas={comunas}
            regionesVolcan={regionesVolcan}
            guardarDireccion={guardarDireccion}
            quitarDireccion={quitarDireccion}
            comenzarEdicionDireccion={comenzarEdicionDireccion}
            editandoDireccion={editandoDireccion}
            erroresDireccion={erroresDireccion}
            mostrarAvisoDireccion={mostrarAvisoDireccion}
            preferencia={preferencia}
            setPreferencia={cambiarPreferencia}
            guardarPreferencias={guardarPreferencias}
            preferenciaGuardada={preferenciaGuardada}
            mensaje={mensaje}
            pedidosCliente={pedidosCliente}
            pedidoAbierto={pedidoAbierto}
            comprobanteAbierto={comprobanteAbierto}
            alternarComprobante={alternarComprobante}
            alternarPedido={alternarPedido}
            textoPedido={textoPedido}
        />
    )
}

export default CuentaContainer
