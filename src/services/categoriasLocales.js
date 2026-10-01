import categoriasIniciales from '../data/categoriasData'
import { leerArreglo, guardarArreglo } from './almacenamientoDatos'

// Categorías del inventario
export function cargarCategorias() {
    return leerArreglo('categoriasVolcan', categoriasIniciales).filter(categoria => categoria && typeof categoria.valor === 'string')
}

export function guardarCategorias(categorias) {
    return guardarArreglo('categoriasVolcan', categorias)
}

export function nombreCategoria(valor) {
    const categoria = cargarCategorias().find(item => item.valor === valor)
    if (!categoria) return valor
    if (valor === 'cilindros') return 'Cilindros'
    return categoria.label
}
