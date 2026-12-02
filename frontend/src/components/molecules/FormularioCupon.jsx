// Código de descuento y mensajes del formulario
function FormularioCupon({ cupon, setCupon, mensajeCupon, descuento, aplicarCupon, formularioCupon }) {
    let claseCupon = 'mensaje-cupon activo error'
    if (descuento > 0) {
        claseCupon = 'mensaje-cupon activo exito'
    }

    let descripcionError = undefined
    if (mensajeCupon) descripcionError = 'mensaje-error-cupon'
    return (
        <form ref={formularioCupon} onSubmit={aplicarCupon} noValidate>
            <label htmlFor="codigo-cupon">Cupón de descuento</label>
            <div className="cupon-fila">
                <div className="cupon-campo">
                    <input
                        id="codigo-cupon"
                        value={cupon}
                        placeholder="Código promocional"
                        onChange={evento => setCupon(evento.target.value)}
                        aria-invalid={Boolean(mensajeCupon && descuento === 0)}
                        aria-describedby={descripcionError}
                    />
                    {mensajeCupon && (
                        <p id="mensaje-error-cupon" role="status" className={claseCupon}>{mensajeCupon}</p>
                    )}
                </div>
                <button type="submit" className="boton boton-azul">APLICAR</button>
            </div>
        </form>
    )
}

export default FormularioCupon
