// Agrega un producto existente o actualiza la cantidad sin superar el stock
export function agregarProducto(carritoActual, productoBuscado, cantidadSolicitada, idProducto) {
    if (!Number.isSafeInteger(cantidadSolicitada) || cantidadSolicitada < 1) {
        throw new Error('La cantidad debe ser un entero positivo')
    }
    const itemExistente = carritoActual.find((item) => item.id === idProducto)

    if (itemExistente) {
        return carritoActual.map((item) => {
            if (item.id === idProducto) {
                const stock = Number(productoBuscado.stock)
                if (!Number.isSafeInteger(stock) || stock < 1) {
                    throw new Error('El producto no tiene stock disponible')
                }
                let cantidadGuardada = 0
                if (Number.isSafeInteger(item.cantidad) && item.cantidad > 0) {
                    cantidadGuardada = item.cantidad
                }
                const nuevaCantidad = Math.min(cantidadGuardada + cantidadSolicitada, stock)
                return { ...item, cantidad: nuevaCantidad }
            }
            return item
        })
    }
    const disponible = Number(productoBuscado.stock)
    if (!Number.isSafeInteger(disponible) || disponible < 1) {
        throw new Error('El producto no tiene stock disponible')
    }
    const cantidad = Math.min(cantidadSolicitada, disponible)
    return [...carritoActual, { ...productoBuscado, cantidad }]
}

// Resta una unidad del producto sin disminuir la cantidad por debajo de uno
export function restarUnidad(carritoActual, idProducto) {
    return carritoActual.map((item) => {
        if (item.id === idProducto && item.cantidad > 1) {
            return { ...item, cantidad: item.cantidad - 1 }
        }
        return item
    })
}

// Suma una unidad del producto respetando el stock disponible
export function sumarUnidad(carritoActual, idProducto) {
    return carritoActual.map((item) => {
        if (item.id === idProducto && item.cantidad < item.stock) {
            return { ...item, cantidad: item.cantidad + 1 }
        }
        return item
    })
}

// Retira del carrito el producto seleccionado
export function eliminarProducto(carritoActual, idProducto) {
    return carritoActual.filter((item) => item.id !== idProducto)
}
