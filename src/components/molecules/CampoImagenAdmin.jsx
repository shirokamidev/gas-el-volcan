import { useId, useState } from 'react'
import { cargarImagen } from '../../services/imagenesLocales'
import { UserRound } from 'lucide-react'

// Permite seleccionar y previsualizar una imagen de la tienda.
function CampoImagenAdmin({ imagen, cambiar, alCargar, perfil = false, deshabilitado = false }) {
    const identificador = useId()
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(false)

    async function seleccionar(evento) {
        const archivo = evento.target.files[0]
        if (!archivo) return
        setError('')
        setCargando(true)
        if (alCargar) alCargar(true)
        try {
            cambiar(await cargarImagen(archivo, perfil))
        } catch (errorCarga) {
            setError(errorCarga.message)
        } finally {
            setCargando(false)
            if (alCargar) alCargar(false)
            evento.target.value = ''
        }
    }

    function quitarFotografia() {
        setError('')
        cambiar('')
    }

    let etiqueta = 'Imagen (Opcional)'
    let claseCampo = 'admin-campo'
    let claseError = 'admin-error'
    if (perfil) {
        etiqueta = 'Fotografía de perfil (opcional)'
        claseCampo = 'cuenta-campo campo-ancho campo-fotografia-perfil'
        claseError = 'mensaje-error-rectangulo'
    }

    let claseControles = 'campo-imagen-controles'
    if (perfil) claseControles += ' perfil-imagen-controles'

    return (
        <div className={claseCampo}>
            {perfil && (
                <div className="perfil-imagen-acciones">
                    {imagen && <img src={imagen} alt="Vista previa de la fotografía de perfil" className="perfil-fotografia" />}
                    {!imagen && (
                        <div className="cuenta-fotografia-vacia perfil-fotografia">
                            <UserRound size={32} aria-hidden="true" />
                        </div>
                    )}
                </div>
            )}
            <div className={claseControles}>
                <label htmlFor={identificador}>{etiqueta}</label>
                <input id={identificador} type="file" accept="image/jpeg,image/png" onChange={seleccionar} disabled={cargando || deshabilitado} aria-invalid={Boolean(error)} />
                <small className="imagen-ayuda">JPG o PNG, máximo 5 MB.</small>
                {perfil && imagen && (
                    <button type="button" className="boton boton-rojo-nuevo perfil-quitar-fotografia" disabled={cargando || deshabilitado} onClick={quitarFotografia}>
                        QUITAR FOTOGRAFÍA
                    </button>
                )}
                {cargando && <p role="status">Cargando imagen...</p>}
                {error && <p className={claseError} role="alert">{error}</p>}
            </div>
            {!perfil && imagen && <div className="mt-2"><img src={imagen} alt="Vista previa de la imagen" className="img-thumbnail" width="180" /><button type="button" className="btn btn-outline-danger ms-2" onClick={() => cambiar('')}>Quitar imagen</button></div>}
        </div>
    )
}

export default CampoImagenAdmin
