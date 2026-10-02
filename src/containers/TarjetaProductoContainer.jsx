import { useCarrito } from '../context/CarritoContext'
import TarjetaProducto from '../components/organisms/TarjetaProducto'
import { formatearPrecio } from '../utils/formatearPrecio'
import useCantidadProducto from '../hooks/useCantidadProducto'
import { obtenerPrecioVenta, buscarOferta } from '../utils/preciosOfertas'

// Control de cantidad y conexión de la tarjeta con el carrito global
function TarjetaProductoContainer({ producto }) {
    const { agregarAlCarrito } = useCarrito()
    const { cantidad, restar, sumar } = useCantidadProducto(producto && producto.stock || 0)

    if (!producto) return null

    const handleAgregar = () => {
        agregarAlCarrito(producto.id, cantidad)
    }

    return (
        <TarjetaProducto
            producto={producto}
            precioResidencialFormateado={formatearPrecio(obtenerPrecioVenta(producto))}
            oferta={buscarOferta(producto.id)}
            precioAnterior={formatearPrecio(producto.precioResidencial)}
            precioComercialFormateado={formatearPrecio(producto.precioComercial)}
            rutaDetalle={`/producto/${producto.id}`}
            cantidad={cantidad}
            restar={restar}
            sumar={sumar}
            handleAgregar={handleAgregar}
        />
    )
}

export default TarjetaProductoContainer
