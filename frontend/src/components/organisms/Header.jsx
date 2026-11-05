
// Cabecera pública de la tienda
const Header = ({ children }) => {
    return (
        <header className="cabecera-principal">
            {/* Franja de información de contactos oculta en dispositivos móviles */}
            <div className="barra-superior d-none d-lg-block">
                <div className="contenedor contenido-barra-superior">
                    <span>Atención al Cliente: <strong>800 50 9000</strong></span>
                    <span className="texto-peligro">Emergencia: <strong>800 50 9111</strong></span>
                </div>
            </div>

            {children}
        </header>
    )
}

export default Header
