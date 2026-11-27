import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useProductos } from '../context/ProductosContext'
import { validarProductoAdmin } from '../utils/validacionesAdmin'
import AdminFormularioProducto from '../components/organisms/AdminFormularioProducto'
import LayoutAdmin from '../components/templates/LayoutAdmin'

const inicial = {
    codigo: '', nombre: '', categoria: '', precioResidencial: '', precioComercial: '',
    stock: '', stockCritico: '', descripcion: '', imagen: ''
}

// Ambos formularios actualizan la misma fuente de productos
function AdminFormularioProductoContainer({ edicion = false }) {
    const { id } = useParams()
    const navegar = useNavigate()
    const { productos, guardarProducto } = useProductos()
    const seleccionado = productos.find(item => item && item.id === Number(id))
    const [datos, setDatos] = useState(() => {
        if (edicion && seleccionado) return { ...seleccionado }
        return { ...inicial }
    })
    const [errores, setErrores] = useState({})
    const [errorGeneral, setErrorGeneral] = useState('')

    // Reinicia la ficha al cambiar entre crear y editar, aunque React reutilice el componente
    useEffect(() => {
        if (edicion && seleccionado) {
            setDatos({ ...seleccionado })
        } else {
            setDatos({ ...inicial })
        }
        setErrores({})
        setErrorGeneral('')
    }, [edicion, id])

    function cambiar(campo, valor) {
        const nuevosDatos = { ...datos, [campo]: valor }
        setDatos(nuevosDatos)
        const resultado = validarProductoAdmin(nuevosDatos)
        setErrores(actual => ({ ...actual, [campo]: resultado[campo] || '' }))
        setErrorGeneral('')
    }

    async function guardar(evento) {
        evento.preventDefault()
        const resultado = validarProductoAdmin(datos)
        setErrores(resultado)
        if (Object.values(resultado).some(Boolean)) {
            setErrorGeneral('Revisa los campos marcados antes de enviar.')
            return
        }

        const repetido = productos.some(item => {
            if (!item) return false
            if (edicion && seleccionado && item.id === seleccionado.id) return false
            return String(item.codigo || '').trim().toUpperCase() === datos.codigo.trim().toUpperCase()
        })
        if (repetido) {
            setErrorGeneral('Ya existe un producto registrado con ese código.')
            return
        }

        const identificadores = productos.filter(Boolean).map(item => Number(item.id)).filter(Number.isSafeInteger)
        let idProducto = Math.max(0, ...identificadores) + 1
        if (edicion) idProducto = seleccionado.id
        const limpio = {
            ...datos,
            id: idProducto,
            codigo: datos.codigo.trim().toUpperCase(),
            nombre: datos.nombre.trim(),
            descripcion: datos.descripcion.trim(),
            imagen: datos.imagen.trim() || "/images/productos/sin-imagen.svg"
        }
        const numericos = ['precioResidencial', 'precioComercial', 'stock', 'stockCritico']
        numericos.forEach(campo => {
            limpio[campo] = Number(datos[campo])
        })

        let mensajeServidor = ''
        if (!await guardarProducto(limpio, mensaje => { mensajeServidor = mensaje })) {
            setErrorGeneral(mensajeServidor || 'No fue posible guardar el producto en el servidor.')
            return
        }
        navegar('/admin/productos')
    }

    if (edicion && !seleccionado) {
        return <LayoutAdmin titulo="Producto no encontrado" descripcion="El artículo solicitado ya no está disponible."><p>Vuelve al listado de productos.</p></LayoutAdmin>
    }
    let titulo = 'Crear Nuevo Producto'
    if (edicion) titulo = 'Editar Producto'
    return (
        <LayoutAdmin titulo={titulo} descripcion="Completa la información del producto.">
            <AdminFormularioProducto datos={datos} cambiar={cambiar} guardar={guardar} errores={errores} error={errorGeneral} edicion={edicion} />
        </LayoutAdmin>
    )
}

export default AdminFormularioProductoContainer
