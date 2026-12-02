import { useAuth } from '../hooks/useAuth'
import { useMemo, useState } from 'react'
import { useProductos } from '../context/ProductosContext'
import { useOrdenes } from '../context/OrdenesContext'
import AdminTablaProductos from '../components/organisms/AdminTablaProductos'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { normalizarTexto } from '../utils/normalizarTexto'
import { obtenerLimiteCritico } from '../services/almacenamientoDatos'

// Administra la búsqueda y eliminación del inventario
function AdminProductosContainer() {
    const { usuarioActual } = useAuth()
    const { productos, eliminarProducto } = useProductos()
    const contextoOrdenes = useOrdenes()
    let ordenes = []
    if (contextoOrdenes && Array.isArray(contextoOrdenes.ordenes)) ordenes = contextoOrdenes.ordenes
    const [buscar, setBuscar] = useState('')
    const filtrados = useMemo(() => productos.filter(item => item && normalizarTexto(`${item.codigo} ${item.nombre}`).includes(normalizarTexto(buscar))).map(item => {
        let stockMostrado = item.stock
        if (item.stock === 0) stockMostrado = 'Sin stock'
        return { ...item, stockMostrado, stockEnAlerta: item.stock <= obtenerLimiteCritico(item), limiteCritico: obtenerLimiteCritico(item) }
    }), [productos, buscar])
    async function eliminar(id, nombre) {
        if (!usuarioActual || usuarioActual.rol !== 'administrador') return
        const comprometido = ordenes.some(orden => {
            if (!orden || !Array.isArray(orden.productos)) return false
            if (orden.estado === 'Entregado' || orden.estado === 'Cancelado') return false
            return orden.productos.some(item => item && String(item.id) === String(id))
        })
        if (comprometido) {
            window.alert('No puedes eliminar un producto asociado a pedidos pendientes.')
            return
        }
        if (window.confirm(`¿Eliminar el producto ${nombre}?`)) {
            if (!await eliminarProducto(id)) window.alert('No fue posible eliminar el producto.')
        }
    }
    return <LayoutAdmin titulo="Lista de Productos" descripcion="Consulta precios, disponibilidad y stock crítico personalizado."><AdminTablaProductos productos={filtrados} buscar={buscar} setBuscar={setBuscar} eliminar={eliminar} soloLectura={usuarioActual && usuarioActual.rol === 'vendedor'} /></LayoutAdmin>
}
export default AdminProductosContainer
