import categorias, { establecerDatos } from './categoriasApi'
import { solicitar } from './api'

// Obtiene las categorías cargadas desde la API
export function cargarCategorias() {
    return [...categorias]
}

// Actualiza las categorías mediante la API
export async function guardarCategorias(nuevas) {
    try {
        for (const categoria of nuevas) {
            const anterior = categorias.find(item => item.id === categoria.id)
            if (!anterior) await solicitar('/categorias', 'POST', categoria)
            else if (anterior.valor !== categoria.valor || anterior.label !== categoria.label) await solicitar(`/categorias/${categoria.id}`, 'PUT', categoria)
        }
        for (const categoria of categorias) {
            if (!nuevas.some(item => item.id === categoria.id)) await solicitar(`/categorias/${categoria.id}`, 'DELETE')
        }
        establecerDatos(await solicitar('/categorias'))
        return true
    } catch (error) {
        return false
    }
}

// Obtiene el nombre visible de una categoría
export function nombreCategoria(valor) {
    const categoria = cargarCategorias().find(item => item.valor === valor)
    if (!categoria) {
        return valor
    }
    return categoria.label
}
