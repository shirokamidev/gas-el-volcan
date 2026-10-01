import '../../assets/css/utils/autenticacion.css'
import '../../assets/css/utils/formulario-auth.css'

// Distribución general para los formularios de ingreso y registro
const LayoutAutenticacion = ({ children, tipo, navegacion, footer }) => {
    return (
        <main className={`pantalla-autenticacion pagina-${tipo}`}>
            {navegacion}

            {/* Contenido correspondiente al formulario seleccionado */}
            <section className="escena-tarjeta contenedor">
                {children}
            </section>
            {footer}
        </main>
    )
}

export default LayoutAutenticacion
