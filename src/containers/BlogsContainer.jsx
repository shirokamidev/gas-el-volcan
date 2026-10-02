import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cargarContenidoBlogs } from '../services/gestionBlogs'
import { normalizarTexto } from '../utils/normalizarTexto'
import BlogListado from '../components/organisms/BlogListado'

// Controla la búsqueda y los filtros sin modificar los datos originales
function BlogsContainer() {
    const [blogsData] = useState(() => cargarContenidoBlogs().blogs)
    const [parametros] = useSearchParams()
    const [busqueda, setBusqueda] = useState('')
    const [categoria, setCategoria] = useState(parametros.get('categoria') || 'todos')
    const [fecha, setFecha] = useState(parametros.get('fecha') || 'todos')
    const [terminoAplicado, setTerminoAplicado] = useState('')
    useEffect(() => {
        setCategoria(parametros.get('categoria') || 'todos')
        setFecha(parametros.get('fecha') || 'todos')
        setBusqueda('')
        setTerminoAplicado('')
    }, [parametros])
    const hayFiltros = categoria !== 'todos' || fecha !== 'todos' || terminoAplicado !== ''
    const cantidadNoticias = blogsData.length
    const noticias = useMemo(() => blogsData.filter(noticia => {
        if (categoria !== 'todos' && noticia.categoria !== categoria) return false
        if (fecha !== 'todos' && noticia.fecha !== fecha) return false
        if (terminoAplicado) {
            const texto = normalizarTexto(`${noticia.titulo} ${noticia.resumen}`)
            if (!texto.includes(terminoAplicado)) return false
        }
        return true
    }).sort((primera, segunda) => {
        const fechaPrimera = primera.fechaPublicacion.split('/').reverse().join('')
        const fechaSegunda = segunda.fechaPublicacion.split('/').reverse().join('')
        return Number(fechaSegunda) - Number(fechaPrimera)
    }).slice(0, cantidadNoticias), [categoria, fecha, terminoAplicado, cantidadNoticias])

    function buscar(evento) {
        evento.preventDefault()
        if (!busqueda.trim() && categoria === 'todos' && fecha === 'todos') {
            window.alert('Ingresa un término o selecciona un filtro para buscar.')
            return
        }
        setTerminoAplicado(normalizarTexto(busqueda.trim()))
    }

    function limpiar() {
        setBusqueda('')
        setCategoria('todos')
        setFecha('todos')
        setTerminoAplicado('')
    }

    return (
        <BlogListado
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            categoria={categoria}
            setCategoria={setCategoria}
            fecha={fecha}
            setFecha={setFecha}
            noticias={noticias}
            anios={Array.from(new Set([...blogsData.map(blog => blog.fecha), String(new Date().getFullYear()), String(new Date().getFullYear() - 1)])).sort().reverse()}
            hayFiltros={hayFiltros}
            buscar={buscar}
            limpiar={limpiar}
        />
    )
}

export default BlogsContainer
