import { useParams } from 'react-router-dom'
import { cargarContenidoBlogs } from '../services/gestionBlogs'
import DetalleBlogContenido from '../components/organisms/DetalleBlogContenido'

// Selección y navegación entre artículos
function DetalleBlogContainer() {
    const { id } = useParams()
    const { blogs: blogsData, detalles: detallesBlogsData } = cargarContenidoBlogs()
    const noticia = blogsData.find(item => item.id === Number(id))
    const contenido = detallesBlogsData[id] || []
    function compartir() {
        navigator.clipboard.writeText(window.location.href.split('#')[0]).then(() => window.alert('Enlace copiado.')).catch(() => window.alert('No se pudo copiar el enlace.'))
    }
    return <DetalleBlogContenido noticia={noticia} contenido={contenido} compartir={compartir} />
}
export default DetalleBlogContainer
