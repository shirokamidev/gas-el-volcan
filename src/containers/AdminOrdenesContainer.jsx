import AdminOrdenesContenido from '../components/organisms/AdminOrdenesContenido'
import { useState } from 'react'
import { useOrdenes } from '../context/OrdenesContext'
import { etapasDespacho } from '../data/recorridosData'

// El administrador consulta pedidos y actualiza el estado explícitamente
function AdminOrdenesContainer() {
    const { ordenes, cambiarEstado } = useOrdenes()
    const [busqueda, setBusqueda] = useState('')
    const [seleccion, setSeleccion] = useState('')
    const [mensaje, setMensaje] = useState('')
    const filtradas = ordenes.filter(orden => orden && `${orden.numero} ${orden.cliente} ${orden.rut}`.toLowerCase().includes(busqueda.trim().toLowerCase()))
    function actualizar(orden, etapa) {
        const indice = Number(etapa)
        if (!Number.isInteger(indice) || indice < 0 || indice >= etapasDespacho.length) {
            setMensaje('Seleccione un estado válido del pedido.')
            return
        }
        const estado = etapasDespacho[indice]
        if (cambiarEstado(orden.numero, estado, indice)) setMensaje(`Estado de ${orden.numero}: ${estado}.`)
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
    return <AdminOrdenesContenido ordenes={ordenes} busqueda={busqueda} setBusqueda={setBusqueda} filtradas={filtradas} seleccion={seleccion} mensaje={mensaje} alternarSeleccion={alternarSeleccion} textoDetalle={textoDetalle} actualizar={actualizar} />
}
export default AdminOrdenesContainer
