import { useParams } from 'react-router-dom'
import '../../../assets/css/pages/admin-producto-formulario.css'
import AdminFormularioProductoContainer from '../../../containers/AdminFormularioProductoContainer'

// Formulario de productos del panel
function AdminFormularioProductoPage({ edicion }) {
    const { id } = useParams()
    let claveFormulario = 'producto-nuevo'
    if (edicion) claveFormulario = `producto-editar-${id}`

    return <AdminFormularioProductoContainer key={claveFormulario} edicion={edicion} />
}

export default AdminFormularioProductoPage
