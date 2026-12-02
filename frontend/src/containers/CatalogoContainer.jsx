import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProductos } from '../context/ProductosContext'
import { cargarCategorias } from '../services/gestionCategorias'
import { normalizarTexto } from '../utils/normalizarTexto'
import { filtrarProductos } from '../utils/filtrarProductos'
import CatalogoContenido from '../components/organisms/CatalogoContenido'
import TarjetaProductoContainer from './TarjetaProductoContainer'

// Búsqueda y filtros del catálogo
// Estado de categorías, búsqueda e impresión del catálogo
function CatalogoContainer() {
    const categoriasData = cargarCategorias()
    const { productos: productosData } = useProductos()
    const [parametrosBusqueda] = useSearchParams()
    const categoriaEnUrl = parametrosBusqueda.get('categoria')
    let categoriaInicial = 'todos'
    if (categoriasData.some(categoria => categoria.valor === categoriaEnUrl)) categoriaInicial = categoriaEnUrl

    // Recupera la categoría indicada al acceder desde el detalle del producto
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categoriaInicial)
    const [categoriaAplicada, setCategoriaAplicada] = useState(categoriaInicial)
    const [terminoBusqueda, setTerminoBusqueda] = useState('')
    const [busquedaActiva, setBusquedaActiva] = useState('')
    const [filtrosMovilVisible, setFiltrosMovilVisible] = useState(false)

    // Productos que coinciden con los filtros seleccionados
    const productosFiltrados = useMemo(() =>
        filtrarProductos(productosData, categoriaAplicada, busquedaActiva),
    [productosData, categoriaAplicada, busquedaActiva])

    // Aplica la búsqueda escrita por el usuario y comprueba sus coincidencias
    const handleBuscar = (evento) => {
        evento.preventDefault()

        const busqueda = normalizarTexto(terminoBusqueda)

        if (!busqueda) {
            window.alert('Por favor ingresa el nombre o una palabra del producto para buscar.')
            return
        }

        const encontrados = filtrarProductos(productosData, categoriaAplicada, busqueda)

        if (encontrados.length === 0) {
            window.alert('No se encontraron productos para esta búsqueda. Revisa el nombre o restablece los filtros.')
            return
        }

        setBusquedaActiva(terminoBusqueda.trim())
    }

    // Limpia el texto de búsqueda y recupera los productos disponibles
    const handleLimpiarBusqueda = () => {
        setTerminoBusqueda('')
        setBusquedaActiva('')
    }

    // Restablece las categorías y la búsqueda para mostrar el catálogo completo
    const handleRestablecer = () => {
        setCategoriaSeleccionada('todos')
        setCategoriaAplicada('todos')
        handleLimpiarBusqueda()
    }

    // Selecciona una categoría sin aplicar el cambio hasta confirmarlo en móvil
    const handleSeleccionarCategoria = (id) => {
        setCategoriaSeleccionada(id)
        setBusquedaActiva('')
        setTerminoBusqueda('')

        if (window.matchMedia('(min-width: 992px)').matches) {
            setCategoriaAplicada(id)
        }
    }

    // Cierra el panel y descarta una selección que no fue confirmada
    const handleCerrarFiltros = () => {
        setCategoriaSeleccionada(categoriaAplicada)
        setFiltrosMovilVisible(false)
    }

    // Confirma la categoría y regresa al inicio de los resultados
    const handleMostrarResultados = () => {
        setCategoriaAplicada(categoriaSeleccionada)
        setFiltrosMovilVisible(false)

        window.requestAnimationFrame(() => {
            document.getElementById('herramientas-catalogo') && document.getElementById('herramientas-catalogo').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        })
    }

    // Abre la impresión del catálogo desde el navegador
    const handleImprimir = () => {
        if (productosFiltrados.length === 0) {
            window.alert('No hay productos disponibles para imprimir.')
            return
        }

        window.print()
    }

    // Permite cerrar el panel de filtros con Escape o al cambiar a escritorio
    useEffect(() => {
        if (!filtrosMovilVisible) return

        const cerrarConEscape = (evento) => {
            if (evento.key === 'Escape') {
                setCategoriaSeleccionada(categoriaAplicada)
                setFiltrosMovilVisible(false)
            }
        }

        const cerrarEnEscritorio = () => {
            if (window.matchMedia('(min-width: 992px)').matches) {
                setCategoriaSeleccionada(categoriaAplicada)
                setFiltrosMovilVisible(false)
            }
        }

        window.addEventListener('keydown', cerrarConEscape)
        window.addEventListener('resize', cerrarEnEscritorio)

        return () => {
            window.removeEventListener('keydown', cerrarConEscape)
            window.removeEventListener('resize', cerrarEnEscritorio)
        }
    }, [filtrosMovilVisible, categoriaAplicada])

    return (
        <CatalogoContenido
            categorias={categoriasData}
            categoriaSeleccionada={categoriaSeleccionada}
            categoriaAplicada={categoriaAplicada}
            terminoBusqueda={terminoBusqueda}
            busquedaActiva={busquedaActiva}
            filtrosMovilVisible={filtrosMovilVisible}
            productosFiltrados={productosFiltrados}
            setTerminoBusqueda={setTerminoBusqueda}
            setFiltrosMovilVisible={setFiltrosMovilVisible}
            handleBuscar={handleBuscar}
            handleRestablecer={handleRestablecer}
            handleSeleccionarCategoria={handleSeleccionarCategoria}
            handleCerrarFiltros={handleCerrarFiltros}
            handleMostrarResultados={handleMostrarResultados}
            handleImprimir={handleImprimir}
            TarjetaProducto={TarjetaProductoContainer}
        />
    )
}

export default CatalogoContainer
