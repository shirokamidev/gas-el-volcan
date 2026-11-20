import LayoutAutenticacion from '../components/templates/LayoutAutenticacion'
import NavegacionAutenticacion from '../components/organisms/NavegacionAutenticacion'
import FooterAutenticacion from '../components/organisms/FooterAutenticacion'

// Navegación de acceso y registro
function LayoutAutenticacionContainer({ children, tipo }) {
    return (
        <LayoutAutenticacion
            tipo={tipo}
            navegacion={<NavegacionAutenticacion />}
            footer={<FooterAutenticacion />}
        >
            {children}
        </LayoutAutenticacion>
    )
}

export default LayoutAutenticacionContainer
