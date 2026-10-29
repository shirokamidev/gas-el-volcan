import { useEffect, useState } from 'react'

// Control de cantidad compartido entre tarjetas y detalle de productos
function useCantidadProducto(stock) {
    let stockDisponible = 0
    if (Number.isSafeInteger(stock) && stock > 0) stockDisponible = stock
    let cantidadInicial = 0
    if (stockDisponible > 0) cantidadInicial = 1
    const [cantidad, setCantidad] = useState(cantidadInicial)

    useEffect(() => {
        setCantidad(actual => {
            if (stockDisponible === 0) return 0
            return Math.min(stockDisponible, Math.max(1, actual))
        })
    }, [stockDisponible])

    // Mantiene la cantidad mínima en una unidad
    const restar = () => {
        setCantidad(cantidadActual => {
            if (stockDisponible === 0) return 0
            return Math.max(1, cantidadActual - 1)
        })
    }

    // Impide seleccionar más unidades que las disponibles
    const sumar = () => {
        setCantidad(cantidadActual => {
            if (stockDisponible > 0) return Math.min(stockDisponible, cantidadActual + 1)
            return 0
        })
    }

    return { cantidad, restar, sumar }
}

export default useCantidadProducto
