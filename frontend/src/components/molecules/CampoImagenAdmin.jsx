import { useId, useState } from 'react'
import { cargarImagen } from '../../services/imagenesApi'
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

    let etiqueta = 'Imagen (Opcional)'
    let claseCampo = 'admin-campo'
    let claseError = 'admin-error'
    if (perfil) {
        etiqueta = 'Fotografía de perfil (opcional)'
        claseCampo = 'cuenta-campo campo-ancho campo-fotografia-perfil'
        claseError = 'mensaje-error-rectangulo'
    }

    return <div className={claseCampo}>
        <label htmlFor={identificador}>{etiqueta}</label>
        {perfil && <div className="perfil-imagen-acciones">
            {imagen && <img src={imagen} alt="Vista previa de la fotografía de perfil" className="rounded-circle object-fit-cover" width="96" height="96" />}
            {!imagen && <div className="cuenta-fotografia-vacia rounded-circle bg-light border d-flex align-items-center justify-content-center"><UserRound size={48} aria-hidden="true" /></div>}
            {imagen && <button type="button" className="boton boton-rojo-nuevo perfil-quitar-fotografia" disabled={cargando || deshabilitado} onClick={() => cambiar('')}>Quitar fotografía</button>}
        </div>}
        <input id={identificador} type="file" accept="image/jpeg,image/png" onChange={seleccionar} disabled={cargando || deshabilitado} aria-invalid={Boolean(error)} />
        <small className="imagen-ayuda">JPG o PNG, máximo 5 MB.</small>
        {cargando && <p role="status">Cargando imagen...</p>}
        {error && <p className={claseError} role="alert">{error}</p>}
        {!perfil && imagen && <div className="mt-2"><img src={imagen} alt="Vista previa de la imagen" className="img-thumbnail" width="180" /><button type="button" className="btn btn-outline-danger ms-2" onClick={() => cambiar('')}>Quitar imagen</button></div>}
    </div>
}

export default CampoImagenAdmin
