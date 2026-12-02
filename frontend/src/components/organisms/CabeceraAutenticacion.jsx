import { Link } from 'react-router-dom'
import logoVolcan from '../../assets/images/logo-volcan.svg'

// Cabecera reutilizable de ambas tarjetas de autenticación
const CabeceraAutenticacion = ({ titulo, subtitulo }) => (
    <header className="cabecera-tarjeta">
        <Link to="/" aria-label="Volver al inicio de Gas El Volcán">
            <img src={logoVolcan} alt="Gas El Volcán" className="logo-empresa" />
        </Link>
        <h1 className="titulo-acceso fw-bold">{titulo}</h1>
        {subtitulo && <p className="subtitulo-acceso">{subtitulo}</p>}
    </header>
)

export default CabeceraAutenticacion
