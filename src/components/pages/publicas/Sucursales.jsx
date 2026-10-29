import { useEffect } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import SucursalesContainer from '../../../containers/SucursalesContainer'
import { validarRequerido } from '../../../utils/validacionesCampos'

import 'leaflet/dist/leaflet.css'
import '../../../assets/css/pages/sucursales.css'

// Reinicia los filtros cuando cambia la búsqueda indicada en la dirección
const Sucursales = () => {
    const [parametros] = useSearchParams()
    const ubicacion = useLocation()
    const navegar = useNavigate()
    const terminoBusqueda = parametros.get('buscar') || ''

    // Mantiene la posición del destino cuando termina de cargar el banner
    useEffect(() => {
        const destinos = ['#seccion-busqueda', '#detalle-sucursal', '#seccion-mapa-directorio']
        if (!destinos.includes(ubicacion.hash)) return

        const desplazarAlDestino = () => {
            const destino = document.getElementById(ubicacion.hash.slice(1))
            if (!destino) return

            destino.scrollIntoView({
                block: 'start',
                behavior: 'instant'
            })
        }

        const fotograma = window.requestAnimationFrame(desplazarAlDestino)
        const banner = document.querySelector('.imagen-banner')

        if (banner && !banner.complete) {
            banner.addEventListener('load', desplazarAlDestino)
        }

        return () => {
            window.cancelAnimationFrame(fotograma)
            if (banner) banner.removeEventListener('load', desplazarAlDestino)
        }
    }, [ubicacion.hash, ubicacion.key])

    // Conserva la búsqueda al desplazarse entre el mapa y el formulario
    const cambiarAncla = (ancla) => {
        navegar({
            pathname: ubicacion.pathname,
            search: ubicacion.search,
            hash: ancla
        }, { replace: true })
    }

    if (parametros.has('buscar') && !validarRequerido(terminoBusqueda)) {
        return <main className="pagina-nueva"><div className="contenedor"><p>Ingresa una comuna para buscar puntos de atención.</p></div></main>
    }

    return (
        <SucursalesContainer
            key={terminoBusqueda}
            terminoBusqueda={terminoBusqueda}
            cambiarAncla={cambiarAncla}
        />
    )
}

export default Sucursales
