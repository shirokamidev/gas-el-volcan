import { useId } from 'react'
import AyudaCorreo from '../atoms/AyudaCorreo'

// Campo compartido con mensajes visibles para crear y editar registros
function CampoAdmin({ etiqueta, nombre, valor, cambiar, tipo = 'text', opciones, obligatorio = true, detalle = '', minimo, autocompletar = 'off', error = '' }) {
    const idInstancia = useId()
    const identificador = `admin-${nombre}-${idInstancia.replace(/:/g, '')}`
    const idError = `${identificador}-error`
    const idAyuda = `${identificador}-ayuda`
    const descripciones = []
    if (detalle || nombre === 'correo') descripciones.push(idAyuda)
    if (error) descripciones.push(idError)

    return (
        <div className="admin-campo">
            <label htmlFor={identificador}>
                {etiqueta}{obligatorio && <span aria-hidden="true"> *</span>}
            </label>
            {opciones && (
                <select id={identificador} value={valor} onChange={evento => cambiar(nombre, evento.target.value)} required={obligatorio} aria-invalid={Boolean(error)} aria-describedby={descripciones.join(' ') || undefined}>
                    {opciones.map(opcion => <option key={opcion.valor} value={opcion.valor} disabled={opcion.valor === ""}>{opcion.etiqueta}</option>)}
                </select>
            )}
            {!opciones && (
                <input id={identificador} name={nombre} autoComplete={autocompletar} type={tipo} value={valor} min={minimo} onChange={evento => cambiar(nombre, evento.target.value)} required={obligatorio} aria-invalid={Boolean(error)} aria-describedby={descripciones.join(' ') || undefined} />
            )}
            {detalle && nombre !== 'correo' && <small id={idAyuda}>{detalle}</small>}
            {nombre === 'correo' && <AyudaCorreo id={idAyuda} valor={valor} />}
            {error && <small id={idError} className="admin-error-campo" role="alert">{error}</small>}
        </div>
    )
}

export default CampoAdmin
