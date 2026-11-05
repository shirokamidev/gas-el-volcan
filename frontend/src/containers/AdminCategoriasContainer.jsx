import '../assets/css/pages/admin-categorias.css'
import { useState } from 'react'
import AdminCategoriasContenido from '../components/organisms/AdminCategoriasContenido'
import { useProductos } from '../context/ProductosContext'
import { cargarCategorias, guardarCategorias } from '../services/categoriasLocales'

// Categorías del catálogo
function AdminCategoriasContainer() {
    const { productos, actualizarProductos } = useProductos()
    const [categorias, setCategorias] = useState(cargarCategorias)
    const [nombre, setNombre] = useState('')
    const [editarId, setEditarId] = useState(null)
    const [mensaje, setMensaje] = useState('')
    const [errorNombre, setErrorNombre] = useState('')
    const [errorGeneral, setErrorGeneral] = useState('')

    function guardar(evento) {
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
        const valor = texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')
        let nuevas = [...categorias]
        if (editarId !== null) {
            const anterior = categorias.find(item => item.id === editarId)
            if (categorias.some(item => item.id !== editarId && item.valor === valor)) {
                setErrorNombre('Ya existe una categoría con ese identificador.')
                setErrorGeneral('Revisa los campos marcados antes de guardar.')
                return
            }
            if (anterior && anterior.valor !== valor && productos.some(item => item && item.categoria === anterior.valor)) {
                if (typeof actualizarProductos !== 'function') {
                    setMensaje('No se pudo actualizar la categoría de los productos asociados.')
                    return
                }
                const actualizados = productos.map(item => {
                    if (!item || item.categoria !== anterior.valor) return item
                    return { ...item, categoria: valor }
                })
                if (!actualizarProductos(actualizados)) {
                    setMensaje('No se pudo actualizar la categoría de los productos asociados.')
                    return
                }
            }
            nuevas = categorias.map(item => {
                if (item.id === editarId) return { ...item, valor, label: texto }
                return item
            })
        } else {
            if (categorias.some(item => item.valor === valor)) {
                setErrorNombre('El identificador de esa categoría ya existe.')
                setErrorGeneral('Revisa los campos marcados antes de guardar.')
                setMensaje('')
                return
            }
            const id = Math.max(0, ...categorias.map(item => item.id)) + 1
            nuevas.push({ id, valor, label: texto })
        }
        if (!guardarCategorias(nuevas)) {
            setMensaje('No se pudieron guardar las categorías.')
            return
        }
        setCategorias(nuevas)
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

    function eliminar(item) {
        if (productos.some(producto => producto.categoria === item.valor)) {
            setMensaje('No puedes eliminar una categoría que tiene productos asociados.')
            return
        }
        if (!window.confirm(`¿Eliminar la categoría ${item.label}?`)) return
        const nuevas = categorias.filter(categoria => categoria.id !== item.id)
        if (!guardarCategorias(nuevas)) {
            setMensaje('No se pudo eliminar la categoría.')
            return
        }
        setCategorias(nuevas)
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
