import '../assets/css/pages/admin-categorias.css'
import { useState } from 'react'
import AdminCategoriasContenido from '../components/organisms/AdminCategoriasContenido'
import { useProductos } from '../context/ProductosContext'
import { cargarCategorias, guardarCategorias } from '../services/gestionCategorias'

// Categorías del catálogo
function AdminCategoriasContainer() {
    const { productos, recargarProductos } = useProductos()
    const [categorias, setCategorias] = useState(cargarCategorias)
    const [nombre, setNombre] = useState('')
    const [editarId, setEditarId] = useState(null)
    const [mensaje, setMensaje] = useState('')
    const [errorNombre, setErrorNombre] = useState('')
    const [errorGeneral, setErrorGeneral] = useState('')

    async function guardar(evento) {
        evento.preventDefault()
        const texto = nombre.trim()
        if (!texto) {
            setErrorNombre('El nombre de la categoría es obligatorio.')
            setErrorGeneral('Revisa los campos marcados antes de guardar.')
            setMensaje('')
            return
        }
        if (texto.length > 70) {
            setErrorNombre('El nombre de la categoría no puede superar los 70 caracteres.')
            setErrorGeneral('Revisa los campos marcados antes de guardar.')
            setMensaje('')
            return
        }
        if (categorias.some(item => item.id !== editarId && item.label.toLowerCase() === texto.toLowerCase())) {
            setErrorNombre('Ya existe una categoría con ese nombre.')
            setErrorGeneral('Revisa los campos marcados antes de guardar.')
            setMensaje('')
            return
        }
        let nuevas = [...categorias]
        if (editarId !== null) {
            nuevas = categorias.map(item => {
                if (item.id === editarId) return { ...item, label: texto }
                return item
            })
        } else {
            const idCategoria = Math.max(0, ...categorias.map(item => item.id)) + 1
            nuevas.push({ id: idCategoria, valor: String(idCategoria), label: texto })
        }
        if (!await guardarCategorias(nuevas)) {
            setMensaje('No se pudieron guardar las categorías.')
            return
        }
        setCategorias(cargarCategorias())
        await recargarProductos()
        setEditarId(null)
        setNombre('')
        setErrorNombre('')
        setErrorGeneral('')
        setMensaje('Categoría guardada correctamente.')
    }

    function comenzarEdicion(item) {
        setEditarId(item.id)
        setNombre(item.label)
        setMensaje('')
        setErrorNombre('')
        setErrorGeneral('')
    }

    function cambiarNombre(valor) {
        setNombre(valor)
        setMensaje('')
        if (errorNombre || errorGeneral) {
            let errorActual = 'El nombre de la categoría es obligatorio.'
            if (valor.trim()) {
                errorActual = ''
            }
            if (valor.trim().length > 70) {
                errorActual = 'El nombre de la categoría no puede superar los 70 caracteres.'
            }
            if (categorias.some(item => item.id !== editarId && item.label.toLowerCase() === valor.trim().toLowerCase())) {
                errorActual = 'Ya existe una categoría con ese nombre.'
            }
            setErrorNombre(errorActual)
            setErrorGeneral('')
        }
    }

    function cancelarEdicion() {
        setEditarId(null)
        setNombre('')
        setMensaje('')
        setErrorNombre('')
        setErrorGeneral('')
    }

    async function eliminar(item) {
        if (productos.some(producto => producto.categoria === item.valor)) {
            setMensaje('No puedes eliminar una categoría que tiene productos asociados.')
            return
        }
        if (!window.confirm(`¿Eliminar la categoría ${item.label}?`)) return
        const nuevas = categorias.filter(categoria => categoria.id !== item.id)
        if (!await guardarCategorias(nuevas)) {
            setMensaje('No se pudo eliminar la categoría.')
            return
        }
        setCategorias(cargarCategorias())
        await recargarProductos()
        setMensaje('Categoría eliminada.')
    }

    return (
        <AdminCategoriasContenido
            categorias={categorias}
            productos={productos}
            nombre={nombre}
            editarId={editarId}
            errorNombre={errorNombre}
            errorGeneral={errorGeneral}
            mensaje={mensaje}
            cambiarNombre={cambiarNombre}
            comenzarEdicion={comenzarEdicion}
            cancelarEdicion={cancelarEdicion}
            guardar={guardar}
            eliminar={eliminar}
        />
    )
}

export default AdminCategoriasContainer
