import OfertasContenido from '../components/organisms/OfertasContenido'
import ofertasData from '../services/ofertasApi'
import { useProductos } from '../context/ProductosContext'
import TarjetaProductoContainer from './TarjetaProductoContainer'

// Muestra los descuentos vigentes utilizando las mismas tarjetas y precios de la tienda
function OfertasContainer() {
    const { productos } = useProductos()
    const disponibles = ofertasData.map(oferta => productos.find(item => item && item.id === oferta.productoId)).filter(Boolean)
    return <OfertasContenido disponibles={disponibles} TarjetaProducto={TarjetaProductoContainer} />
}
export default OfertasContainer
