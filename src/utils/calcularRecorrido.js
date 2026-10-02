// Calcula la posición del camión según la distancia recorrida
function distancia(origen, destino) {
    const latitud = (destino[0] - origen[0]) * 111000
    const longitud = (destino[1] - origen[1]) * 89000
    return Math.hypot(latitud, longitud)
}

// Se avanza según la distancia recorrida sobre calles, no según el número de puntos
export function calcularRecorrido(recorrido, avance) {
    if (!Array.isArray(recorrido) || recorrido.length === 0 ||
        !recorrido.every(punto => Array.isArray(punto) && punto.length === 2 && punto.every(Number.isFinite))) {
        return { posicion: null, visitados: [] }
    }
    const tramos = []
    let total = 0
    for (let indice = 1; indice < recorrido.length; indice += 1) {
        const longitud = distancia(recorrido[indice - 1], recorrido[indice])
        tramos.push(longitud)
        total += longitud
    }
    const progreso = Math.min(1, Math.max(0, Number(avance) || 0))
    const esperado = total * progreso
    let acumulado = 0
    const visitados = [recorrido[0]]

    for (let indice = 0; indice < tramos.length; indice += 1) {
        const longitud = tramos[indice]
        if (acumulado + longitud >= esperado) {
            let fraccion = 0
            if (longitud > 0) fraccion = (esperado - acumulado) / longitud
            const desde = recorrido[indice]
            const hasta = recorrido[indice + 1]
            const posicion = [
                desde[0] + (hasta[0] - desde[0]) * fraccion,
                desde[1] + (hasta[1] - desde[1]) * fraccion
            ]
            visitados.push(posicion)
            return { posicion, visitados }
        }
        acumulado += longitud
        visitados.push(recorrido[indice + 1])
    }
    return { posicion: recorrido[recorrido.length - 1], visitados: recorrido }
}
