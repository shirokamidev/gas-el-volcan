import { useAuth } from '../hooks/useAuth'
import AdminOrdenesContenido from '../components/organisms/AdminOrdenesContenido'
import { useState } from 'react'
import { useOrdenes } from '../context/OrdenesContext'
import { etapasDespacho } from '../services/recorridosApi'

// El administrador consulta pedidos y actualiza el estado explícitamente
function AdminOrdenesContainer() {
    const { usuarioActual } = useAuth()
    const { ordenes, cambiarEstado } = useOrdenes()
    const [busqueda, setBusqueda] = useState('')
    const [seleccion, setSeleccion] = useState('')
    const [mensaje, setMensaje] = useState('')
    const filtradas = ordenes.filter(orden => orden && `${orden.numero} ${orden.cliente} ${orden.rut}`.toLowerCase().includes(busqueda.trim().toLowerCase()))
    async function actualizar(orden, etapa) {
        if (!usuarioActual || usuarioActual.rol !== 'administrador') return
        const indice = Number(etapa)
        if (!Number.isInteger(indice) || indice < 0 || indice >= etapasDespacho.length) {
            setMensaje('Seleccione un estado válido del pedido.')
            return
        }
        const estado = etapasDespacho[indice]
        if (await cambiarEstado(orden.id, estado, indice)) setMensaje(`Estado de ${orden.numero}: ${estado}.`)
        else setMensaje('No se pudo guardar el nuevo estado.')
    }
    function alternarSeleccion(numero) {
        if (seleccion === numero) {
            setSeleccion('')
            return
        }
        setSeleccion(numero)
    }
    function textoDetalle(numero) {
        if (seleccion === numero) return 'Cerrar'
        return 'Ver detalles'
    }
    return <AdminOrdenesContenido ordenes={ordenes} busqueda={busqueda} setBusqueda={setBusqueda} filtradas={filtradas} seleccion={seleccion} mensaje={mensaje} alternarSeleccion={alternarSeleccion} textoDetalle={textoDetalle} actualizar={actualizar} soloLectura={usuarioActual && usuarioActual.rol === 'vendedor'} />
}
export default AdminOrdenesContainer
