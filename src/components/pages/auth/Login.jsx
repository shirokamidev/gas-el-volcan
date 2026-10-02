import LoginContainer from '../../../containers/LoginContainer'
import LayoutAutenticacionContainer from '../../../containers/LayoutAutenticacionContainer'
import '../../../assets/css/pages/login.css'

// Vista de ingreso a la Sucursal Virtual
function Login() {
    return (
        <LayoutAutenticacionContainer tipo="login">
            <LoginContainer />
        </LayoutAutenticacionContainer>
    )
}

export default Login
