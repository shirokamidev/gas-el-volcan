import useEstadoServicios from '../hooks/useEstadoServicios'
import { obtenerPrecioVenta } from '../utils/preciosOfertas'
import { useProductos } from '../context/ProductosContext'
import { cargarCategorias } from '../services/gestionCategorias'
import { useCarrito } from '../context/CarritoContext'
import { formatearPrecio } from '../utils/formatearPrecio'
import { obtenerLimiteCritico } from '../services/almacenamientoDatos'
import useCantidadProducto from '../hooks/useCantidadProducto'
import DetalleProductoContenido from '../components/organisms/DetalleProductoContenido'
import TarjetaProductoContainer from './TarjetaProductoContainer'

// Detalle y compra del producto
function DetalleProductoContainer({ idProducto }) {
    const { productos: productosData } = useProductos()
    const { agregarAlCarrito } = useCarrito()
    const fallos = useEstadoServicios()
    const producto = productosData.find((item) => item.id === Number(idProducto))
    let stockDisponible = 0
    let categoriaProducto = ''
    let productosRelacionados = []
    let rutaCategoria = '/productos'
    let precioResidencial = ''
    let precioComercial = ''
    let stockBajo = false
    if (producto) {
        stockDisponible = producto.stock
        categoriaProducto = producto.categoria
        productosRelacionados = productosData.filter(item => item.categoria === producto.categoria && item.id !== producto.id).slice(0, 3)
        rutaCategoria = `/productos?categoria=${encodeURIComponent(producto.categoria)}#herramientas-catalogo`
        precioResidencial = formatearPrecio(obtenerPrecioVenta(producto))
        precioComercial = formatearPrecio(producto.precioComercial)
        stockBajo = producto.stock > 0 && producto.stock <= obtenerLimiteCritico(producto)
    }
    const { cantidad, restar, sumar } = useCantidadProducto(stockDisponible)
    const categoria = cargarCategorias().find(item => item.valor === categoriaProducto)
    let nombreCategoria = categoriaProducto
    if (categoria) nombreCategoria = categoria.label

    // Agrega la cantidad seleccionada al carrito compartido
    const handleAgregar = () => {
        if (!producto || !Number.isSafeInteger(producto.stock) || producto.stock < 1) return

        if (fallos.carrito || fallos.ofertas) {
            window.alert('No es posible agregar productos al carrito temporalmente.')
            return
        }
        agregarAlCarrito(producto.id, cantidad)
    }

    return (
        <DetalleProductoContenido
            producto={producto}
            nombreCategoria={nombreCategoria}
            rutaCategoria={rutaCategoria}
            stockBajo={stockBajo}
            precioResidencialFormateado={precioResidencial}
            precioComercialFormateado={precioComercial}
            productosRelacionados={productosRelacionados}
            TarjetaProducto={TarjetaProductoContainer}
            cantidad={cantidad}
            restar={restar}
            sumar={sumar}
            handleAgregar={handleAgregar}
        />
    )
}

export default DetalleProductoContainer
