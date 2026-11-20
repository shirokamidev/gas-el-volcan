import { normalizarTexto } from './normalizarTexto'

// Filtra productos por categoría y por las palabras escritas en la búsqueda
export function filtrarProductos(productos, categoria, termino) {
    const palabras = normalizarTexto(termino).split(/\s+/).filter(Boolean)

    return productos.filter(producto => {
        if (!producto || typeof producto !== 'object') return false
        const coincideCategoria = categoria === 'todos' || producto.categoria === categoria

        const informacion = normalizarTexto([
            producto.nombre,
            producto.descripcion,
            producto.categoria,
            producto.codigo
        ].join(' '))

        const coincideTexto = palabras.every(palabra => informacion.includes(palabra))

        return coincideCategoria && coincideTexto
    })
}
