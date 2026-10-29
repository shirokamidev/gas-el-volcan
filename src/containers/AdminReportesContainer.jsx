import '../assets/css/pages/admin-reportes.css'
import { useProductos } from '../context/ProductosContext'
import { useOrdenes } from '../context/OrdenesContext'
import { cargarUsuarios, obtenerLimiteCritico } from '../services/almacenamientoDatos'
import { formatearPrecio } from '../utils/formatearPrecio'
import LayoutAdmin from '../components/templates/LayoutAdmin'
import { Download, Printer } from 'lucide-react'

// Reportes del inventario y los pedidos
function AdminReportesContainer() {
    const { productos } = useProductos()
    const { ordenes } = useOrdenes()
    const usuarios = cargarUsuarios()
    const productosValidos = productos.filter(Boolean)
    const unidades = productosValidos.reduce((total, item) => {
        const cantidad = Number(item.stock)
        if (Number.isSafeInteger(cantidad) && cantidad > 0) return total + cantidad
        return total
    }, 0)
    const ventas = ordenes.filter(Boolean).reduce((total, orden) => {
        const importe = Number(orden.total)
        if (Number.isFinite(importe) && importe > 0) return total + importe
        return total
    }, 0)
    const criticos = productosValidos.filter(item => Number.isFinite(Number(item.stock)) && Number(item.stock) <= obtenerLimiteCritico(item))

    function exportarCsv() {
        const cabeceras = ['Código', 'Producto', 'Stock', 'Stock crítico', 'Precio residencial']
        const filas = productos.map(item => [
            item.codigo,
            item.nombre,
            item.stock,
            obtenerLimiteCritico(item),
            item.precioResidencial
        ])
        const contenido = [cabeceras, ...filas]
            .map(fila => fila.map(valor => `"${String(valor).replace(/"/g, '""')}"`).join(';'))
            .join('\n')
        const url = URL.createObjectURL(new Blob(['\ufeff', contenido], {
            type: 'text/csv;charset=utf-8'
        }))
        const enlace = document.createElement('a')
        enlace.href = url
        enlace.download = 'reporte-inventario-gas-el-volcan.csv'
        enlace.click()
        URL.revokeObjectURL(url)
    }

    const indicadores = [
        { texto: 'Productos', valor: productos.length },
        { texto: 'Unidades', valor: unidades },
        { texto: 'Críticos', valor: criticos.length },
        { texto: 'Usuarios', valor: usuarios.length },
        { texto: 'Órdenes', valor: ordenes.length },
        { texto: 'Total en pedidos', valor: `$${formatearPrecio(ventas)}` }
    ]

    return (
        <LayoutAdmin
            titulo="Reportes"
            descripcion="Resumen del catálogo, cuentas y órdenes registradas."
        >
            <section className="admin-cifras admin-cifras-reportes">
                {indicadores.map(item => (
                    <article className="admin-cifra" key={item.texto}>
                        <span>{item.texto}</span>
                        <strong>{item.valor}</strong>
                    </article>
                ))}
            </section>

            <section className="admin-tarjeta">
                <div className="admin-encabezado-tarjeta">
                    <h2>Inventario y existencias</h2>
                    <div className="admin-reporte-acciones">
                        <button
                            type="button"
                            className="boton boton-azul"
                            onClick={exportarCsv}
                        >
                            <Download size={17} /> EXPORTAR CSV
                        </button>
                        <button
                            type="button"
                            className="boton boton-borde-oscuro"
                            onClick={() => window.print()}
                        >
                            <Printer size={17} /> IMPRIMIR
                        </button>
                    </div>
                </div>

                <div className="admin-tabla-desplazable">
                    <table className="admin-tabla">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Producto</th>
                                <th>Stock</th>
                                <th>Stock crítico</th>
                                <th>Precio residencial</th>
                            </tr>
                        </thead>
                        <tbody>
                            {productos.map(item => (
                                <tr key={item.id}>
                                    <td>{item.codigo}</td>
                                    <td>{item.nombre}</td>
                                    <td>{item.stock}</td>
                                    <td>{obtenerLimiteCritico(item)}</td>
                                    <td>${formatearPrecio(item.precioResidencial)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </LayoutAdmin>
    )
}

export default AdminReportesContainer
