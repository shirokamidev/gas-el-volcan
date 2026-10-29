
import { useLayoutEffect, useRef, useState } from 'react'

// Estructura principal de las vistas públicas
const LayoutPublico = ({ children, header, footer }) => {
    const contenido = useRef(null)
    const [regionPrincipal, setRegionPrincipal] = useState(false)
    useLayoutEffect(() => {
        if (!contenido.current) return
        const tieneMain = Boolean(contenido.current.querySelector('main'))
        setRegionPrincipal(!tieneMain)
    }, [children])
    let rol = undefined
    if (regionPrincipal) rol = 'main'
    return (
        <div className="layout-publico">
            {header}

            {/* Contenedor dinámico de vistas inyectadas por el Router */}
            <div className="contenido-principal" ref={contenido} role={rol}>
                {children}
            </div>

            {footer}
        </div>
    )
}

export default LayoutPublico
