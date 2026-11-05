import '../../assets/css/utils/control-cantidad.css'

// Control de unidades seleccionado para las tarjetas de productos
function ControlCantidad({ nombreProducto, stock, cantidad, restar, sumar, className = 'mb-2' }) {
    let stockDisponible = 0
    if (Number.isSafeInteger(stock) && stock > 0) stockDisponible = stock
    let minimo = 0
    if (stockDisponible > 0) minimo = 1
    return (
        <div className={`control-cantidad${className && ` ${className}` || ''}`}>
            <button
                type="button"
                className="btn-restar"
                onClick={restar}
                aria-label={`Restar una unidad de ${nombreProducto}`}
                disabled={cantidad <= 1 || stockDisponible === 0}
            >
                -
            </button>
            <input
                type="number"
                value={cantidad}
                min={minimo}
                max={stockDisponible}
                className="input-cantidad"
                aria-label={`Cantidad de ${nombreProducto}`}
                readOnly
            />
            <button
                type="button"
                className="btn-sumar"
                onClick={sumar}
                aria-label={`Sumar una unidad de ${nombreProducto}`}
                disabled={cantidad >= stockDisponible || stockDisponible === 0}
            >
                +
            </button>
        </div>
    )
}

export default ControlCantidad
