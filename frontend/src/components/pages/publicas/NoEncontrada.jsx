import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Home, SearchX, ArrowLeft } from 'lucide-react'
import logoVolcan from '../../../assets/images/logo-volcan.svg'
import '../../../assets/css/pages/no-encontrada.css'

// La página no encontrada usa una identidad propia sin header ni footer
function NoEncontrada() {
    useEffect(() => {
        const tituloAnterior = document.title
        document.title = '404 | Página no encontrada | Gas El Volcán'
        return () => { document.title = tituloAnterior }
    }, [])
    return (
        <main className="pagina-nueva pagina-no-encontrada">
            <div className="contenedor">
                <div className="error-404">
                    <Link to="/" className="logo-error-404">
                        <img src={logoVolcan} alt="Gas El Volcán, volver al inicio" />
                    </Link>
                    <span className="etiqueta-capsula"><SearchX size={16} /> PÁGINA NO DISPONIBLE</span>
                    <div className="error-404-numero">404</div>
                    <h1>Ups, esta página no existe</h1>
                    <p>Parece que tomaste otro camino. Nuestro catálogo y las sucursales siguen aquí para ayudarte.</p>
                    <div className="error-404-acciones">
                        <Link to="/" className="boton boton-naranja"><Home size={18} /> VOLVER AL INICIO</Link>
                        <Link to="/productos" className="boton boton-azul"><ArrowLeft size={18} /> VER PRODUCTOS</Link>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default NoEncontrada
