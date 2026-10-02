import { useParams } from 'react-router-dom'
import DetalleProductoContainer from '../../../containers/DetalleProductoContainer'
import '../../../assets/css/pages/detalle-producto.css'

// Vista del detalle correspondiente al producto seleccionado
function DetalleProducto() {
    const { id } = useParams()

    return <DetalleProductoContainer key={id} idProducto={id} />
}

export default DetalleProducto
