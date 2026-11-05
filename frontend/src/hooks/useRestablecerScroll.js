import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Restablece el desplazamiento al cambiar de página o entrar a una sección
function useRestablecerScroll() {
    const { pathname, hash } = useLocation()

    // Evita que el navegador recupere una posición anterior al cambiar de ruta
    useLayoutEffect(() => {
        const restauracionAnterior = window.history.scrollRestoration
        window.history.scrollRestoration = 'manual'

        return () => {
            window.history.scrollRestoration = restauracionAnterior
        }
    }, [])

    // Espera al contenido de la ruta cuando un enlace contiene un ancla
    useLayoutEffect(() => {
        const raiz = document.documentElement
        raiz.classList.add('scroll-inmediato')
        let observador

        const actualizarDesplazamiento = () => {
            if (!hash) {
                window.scrollTo(0, 0)
                raiz.classList.remove('scroll-inmediato')
                return true
            }

            let identificador = hash.slice(1)
            try {
                identificador = decodeURIComponent(identificador)
            } catch {
                raiz.classList.remove('scroll-inmediato')
                return true
            }
            const destino = document.getElementById(identificador)
            if (!destino) return false

            destino.scrollIntoView({ block: 'start', behavior: 'instant' })
            raiz.classList.remove('scroll-inmediato')
            return true
        }

        if (!actualizarDesplazamiento()) {
            // Observa el montaje de páginas cargadas de manera diferida
            observador = new MutationObserver(() => {
                if (actualizarDesplazamiento()) observador.disconnect()
            })
            observador.observe(document.getElementById('root') || document.body, {
                childList: true,
                subtree: true
            })
        }

        return () => {
            if (observador) observador.disconnect()
            raiz.classList.remove('scroll-inmediato')
        }
    }, [pathname, hash])
}

export default useRestablecerScroll
