import { WifiOff } from 'lucide-react'

// Presenta un aviso únicamente en la sección que no está disponible
function ServicioNoDisponible({ mensaje }) {
    return (
        <section className="container py-5 text-center" role="alert">
            <WifiOff size={40} strokeWidth={1.5} className="text-naranja mb-3" aria-hidden="true" />
            <h2 className="h5 fw-bold">Esta sección no está disponible temporalmente</h2>
            <p className="text-secondary">Puedes seguir utilizando las demás secciones de la tienda.</p>
            <p className="small text-secondary">{mensaje}</p>
            <button type="button" className="boton boton-naranja boton-redondeado" onClick={() => window.location.reload()}>Reintentar</button>
        </section>
    )
}

export default ServicioNoDisponible
