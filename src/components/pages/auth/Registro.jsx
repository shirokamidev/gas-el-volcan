import RegistroContainer from '../../../containers/RegistroContainer'
import LayoutAutenticacionContainer from '../../../containers/LayoutAutenticacionContainer'
import '../../../assets/css/pages/registro.css'

// Vista de registro de clientes de la Sucursal Virtual
function Registro() {
    return (
        <LayoutAutenticacionContainer tipo="registro">
            <RegistroContainer />
        </LayoutAutenticacionContainer>
    )
}

export default Registro
