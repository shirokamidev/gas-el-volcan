import { Link } from 'react-router-dom'

// Navegación de regreso al inicio desde los formularios de autenticación
function NavegacionAutenticacion() {
    return (
        <>
            {/* Navegación de regreso a la tienda */}
            <nav className="navegacion-superior contenedor" aria-label="Navegación de autenticación">
                <Link to="/" className="enlace-regresar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                    Regresar a Inicio
                </Link>
            </nav>
        </>
    )
}

export default NavegacionAutenticacion
