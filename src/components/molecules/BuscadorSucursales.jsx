import Boton from '../atoms/Boton'
import CampoTexto from '../atoms/CampoTexto'

// Buscador de puntos de atención reutilizado en la portada
function BuscadorSucursales({ busqueda, onCambiarBusqueda, buscarSucursal }) {
    return (
        <form className="buscador-principal" onSubmit={buscarSucursal}>
            <CampoTexto
                type="text"
                aria-label="Buscar un Punto Volcán"
                placeholder="Busca tu Punto Volcán o inicia sesión..."
                value={busqueda}
                onChange={(evento) => onCambiarBusqueda(evento.target.value)}
            />
            <Boton type="submit" className="boton boton-naranja">BUSCAR</Boton>
        </form>
    )
}

export default BuscadorSucursales
