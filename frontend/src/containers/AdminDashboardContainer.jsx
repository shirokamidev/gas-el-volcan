import { useProductos } from '../context/ProductosContext'
import { cargarUsuarios, obtenerLimiteCritico } from '../services/almacenamientoDatos'
import AdminResumen from '../components/organisms/AdminResumen'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { useOrdenes } from '../context/OrdenesContext'
import { cargarCategorias } from '../services/categoriasLocales'
import AdminGraficos from '../components/organisms/AdminGraficos'

// Indicadores del panel de administración
function AdminDashboardContainer() {
    const { productos } = useProductos()
    const { ordenes } = useOrdenes()
    const usuarios = cargarUsuarios()
    const productosValidos = productos.filter(Boolean)
    const criticos = productosValidos.filter(item => Number.isSafeInteger(Number(item.stock)) && Number(item.stock) > 0 && Number(item.stock) <= obtenerLimiteCritico(item))
    const agotados = productosValidos.filter(item => Number(item.stock) === 0)
    const totalUnidades = productosValidos.reduce((total, item) => {
        const cantidad = Number(item.stock)
        if (Number.isSafeInteger(cantidad) && cantidad > 0) return total + cantidad
        return total
    }, 0)
    const cifras = [
        { texto: 'Productos registrados', valor: productos.length },
        { texto: 'Pedidos registrados', valor: ordenes.length },
        { texto: 'Usuarios activos en el registro', valor: usuarios.length },
        { texto: 'Unidades en inventario', valor: totalUnidades },
        { texto: 'Stock crítico', valor: criticos.length },
        { texto: 'Productos sin stock', valor: agotados.length }
    ]
    const alertas = [...agotados, ...criticos].slice(0, 6).map(item => {
        let disponibilidad = `${item.stock} unidades`
        if (item.stock === 0) disponibilidad = 'Sin stock'
        return { id: item.id, nombre: item.nombre, disponibilidad }
    })
    // Agrupa el stock por las categorías registradas en el catálogo
    const categorias = cargarCategorias().filter(categoria => categoria.valor !== 'todos').map(categoria => ({
        id: categoria.id,
        nombre: categoria.label,
        cantidad: productosValidos.filter(producto => String(producto.categoria) === String(categoria.valor)).reduce((total, producto) => {
            const cantidad = Number(producto.stock)
            if (Number.isSafeInteger(cantidad) && cantidad > 0) return total + cantidad
            return total
        }, 0)
    }))
    const productosConStock = productosValidos.filter(item => Number.isSafeInteger(Number(item.stock)) && Number(item.stock) > 0)
    const disponibilidad = [
        { nombre: 'Stock normal', cantidad: productosConStock.length - criticos.length, color: '#004b87' },
        { nombre: 'Stock crítico', cantidad: criticos.length, color: '#f37021' },
        { nombre: 'Sin stock', cantidad: agotados.length, color: '#dc3545' }
    ]
    return <LayoutAdmin titulo="Bienvenido al Panel de Administración" descripcion="Resumen de productos, usuarios e inventario de Gas El Volcán."><AdminResumen cifras={cifras} alertas={alertas} /><AdminGraficos categorias={categorias} disponibilidad={disponibilidad} /></LayoutAdmin>
}
export default AdminDashboardContainer
