import { WifiOff } from 'lucide-react'
import Boton from '../atoms/Boton'

// Presenta el estado de la conexión antes de mostrar la tienda
function EstadoConexion({ cargando, mensaje, reintentar }) {
    if (cargando) {
        return (
            <main className="min-vh-100 bg-white d-flex flex-column align-items-center justify-content-center text-center px-4" role="status">
                <div className="spinner-border text-naranja mb-4" aria-hidden="true" />
                <h1 className="h5 fw-bold mb-2">Cargando contenido...</h1>
                <p className="text-secondary mb-0">Estamos conectando con Gas El Volcán.</p>
            </main>
        )
    }

    return (
        <main className="min-vh-100 bg-white d-flex flex-column align-items-center justify-content-center text-center px-4">
            <WifiOff size={56} strokeWidth={1.5} className="text-naranja mb-4" aria-hidden="true" />
            <h1 className="h4 fw-bold mb-3">No se pudo conectar con la API</h1>
            <p className="text-secondary limite-ancho mb-3" role="alert">
                ¿Está corriendo el backend? Si lo está, revisa la consola del navegador (F12): puede ser CORS.
            </p>
            {mensaje && <p className="text-secondary small mb-4">{mensaje}</p>}
            <Boton className="boton boton-naranja boton-redondeado" onClick={reintentar}>Reintentar</Boton>
        </main>
    )
}

export default EstadoConexion
