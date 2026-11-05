import { useEffect, useState } from 'react'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'
import IconoCandado from '../atoms/IconoCandado'

// Campo de contraseña con opción para mostrar u ocultar su contenido
function CampoPassword({ id, valor, onChange, onBlur, placeholder, autoComplete, descripcion, error }) {
    const [mostrarPassword, setMostrarPassword] = useState(false)

    useEffect(() => {
        setMostrarPassword(false)
    }, [id])

    let tipo = 'password'
    let etiqueta = 'Mostrar contraseña'
    let descripcionId = undefined
    if (mostrarPassword) {
        tipo = 'text'
        etiqueta = 'Ocultar contraseña'
    }
    const descripciones = []
    if (descripcion) descripciones.push(`${id}-ayuda`)
    if (error) descripciones.push(`${id}-error`)
    if (descripciones.length > 0) descripcionId = descripciones.join(' ')

    return (
        <>
            <div className={`caja-input-flex${error && ' campo-con-error' || ''}`}>
                <IconoCandado />

                <input
                    id={id}
                    type={tipo}
                    placeholder={placeholder}
                    value={valor}
                    onChange={onChange}
                    onBlur={onBlur}
                    autoComplete={autoComplete}
                    className="input-limpio"
                    aria-invalid={Boolean(error)}
                    aria-describedby={descripcionId}
                />

                {error && <AlertCircle size={18} className="icono-alerta-password" aria-hidden="true" />}
                <button
                    type="button"
                    className="icono-derecho icono-toggle-password"
                    onClick={() => setMostrarPassword(actual => !actual)}
                    aria-label={etiqueta}
                    aria-pressed={mostrarPassword}
                >
                    {mostrarPassword && <Eye size={20} aria-hidden="true" />}
                    {!mostrarPassword && <EyeOff size={20} aria-hidden="true" />}
                </button>
            </div>

            {descripcion && (
                <span id={`${id}-ayuda`} className="texto-ayuda">
                    {descripcion}
                </span>
            )}

            {error && (
                <span id={`${id}-error`} className="texto-peligro mensaje-error-input" role="alert">
                    <strong>{error}</strong>
                </span>
            )}
        </>
    )
}

export default CampoPassword
