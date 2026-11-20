import { useEffect, useState } from 'react'
import { useCarrito } from '../context/CarritoContext'
import NavBar from '../components/organisms/NavBar'
import { useAuth } from '../hooks/useAuth'

// Estado del menú móvil y datos del carrito en la navegación principal
function NavBarContainer() {
    // Consumo del estado global del carrito
    const { totalItems } = useCarrito()
    const { usuarioActual, cerrarSesion } = useAuth()
    const [menuAbierto, setMenuAbierto] = useState(false)
    const [escritorioAmplio, setEscritorioAmplio] = useState(window.innerWidth >= 992)

    // El menú completo aparece solo cuando hay ancho suficiente para los enlaces
    useEffect(() => {
        function revisarAncho() {
            const mostrarEscritorio = window.innerWidth >= 992
            setEscritorioAmplio(mostrarEscritorio)
            if (mostrarEscritorio) {
                setMenuAbierto(false)
            }
        }

        window.addEventListener('resize', revisarAncho)
        return () => window.removeEventListener('resize', revisarAncho)
    }, [])

    // Bloqueo del desplazamiento de la página mientras el menú móvil está abierto
    useEffect(() => {
        const desbordamientoOriginal = document.body.style.overflow

        const actualizarDesplazamiento = () => {
            document.body.style.overflow = desbordamientoOriginal
            if (menuAbierto && window.innerWidth < 992) document.body.style.overflow = 'hidden'
        }

        actualizarDesplazamiento()
        window.addEventListener('resize', actualizarDesplazamiento)

        return () => {
            document.body.style.overflow = desbordamientoOriginal
            window.removeEventListener('resize', actualizarDesplazamiento)
        }
    }, [menuAbierto])

    useEffect(() => {
        function cerrarConEscape(evento) {
            if (evento.key === 'Escape') setMenuAbierto(false)
        }
        window.addEventListener('keydown', cerrarConEscape)
        return () => window.removeEventListener('keydown', cerrarConEscape)
    }, [])

    // Cierre de la navegación después de seleccionar una página
    const cerrarMenu = () => {
        setMenuAbierto(false)
    }

    return (
        <NavBar
            totalItems={totalItems}
            usuarioActual={usuarioActual}
            cerrarSesion={cerrarSesion}
            menuAbierto={menuAbierto}
            setMenuAbierto={setMenuAbierto}
            cerrarMenu={cerrarMenu}
            escritorioAmplio={escritorioAmplio}
        />
    )
}

export default NavBarContainer
