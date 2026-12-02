import { useEffect, useState } from 'react'
import { diccionarioComunas, puntosVolcan, regionesVolcan, resolverBusquedaVolcan, zonaPorComuna, zonasVolcan } from '../services/sucursalesApi'
import SucursalesContenido from '../components/organisms/SucursalesContenido'
import MapaSucursalesContainer from './MapaSucursalesContainer'

// Búsqueda y selección de sucursales
const SucursalesContainer = ({ terminoBusqueda, cambiarAncla }) => {
    // Recupera la comuna o zona consultada en el buscador de inicio
    const resultadoInicial = resolverBusquedaVolcan(terminoBusqueda)
    const [region, setRegion] = useState(() => resultadoInicial && resultadoInicial.region || '')
    const [comuna, setComuna] = useState(() => resultadoInicial && resultadoInicial.comuna || '')
    const [zonaSeleccionada, setZonaSeleccionada] = useState(() => resultadoInicial && resultadoInicial.zonaId || null)
    const [puntoSeleccionado, setPuntoSeleccionado] = useState(() => resultadoInicial && resultadoInicial.puntoId || null)
    const [versionSeleccion, setVersionSeleccion] = useState(0)

    useEffect(() => {
        const resultado = resolverBusquedaVolcan(terminoBusqueda)
        if (!resultado) return
        setRegion(resultado.region || '')
        setComuna(resultado.comuna || '')
        setZonaSeleccionada(resultado.zonaId || null)
        setPuntoSeleccionado(resultado.puntoId || null)
        setVersionSeleccion(version => version + 1)
    }, [terminoBusqueda])

    // Informa cuando la búsqueda recibida no coincide con las zonas disponibles
    useEffect(() => {
        if (terminoBusqueda && !resolverBusquedaVolcan(terminoBusqueda)) {
            window.alert('Actualmente no contamos con Punto Volcán para esta búsqueda.')
        }
    }, [terminoBusqueda])

    // Restablece la comuna cuando cambia la región seleccionada
    const cambiarRegion = (valor) => {
        setRegion(valor)
        setComuna('')
        setZonaSeleccionada(null)
        setPuntoSeleccionado(null)
    }

    // Muestra el detalle en celular y tableta, y el mapa junto a la ficha en escritorio
    function desplazarAZona() {
        if (!cambiarAncla) return

        if (window.innerWidth < 992) {
            cambiarAncla('#detalle-sucursal')
            return
        }

        cambiarAncla('#seccion-mapa-directorio')
    }

    // Comprueba que exista una zona de atención asociada a la comuna elegida
    const buscarZona = (evento) => {
        evento.preventDefault()

        if (!region || !comuna) {
            window.alert('Por favor selecciona una región y comuna.')
            return
        }

        const idZona = zonaPorComuna[comuna]
        if (!idZona) {
            setZonaSeleccionada(null)
            setPuntoSeleccionado(null)
            window.alert('Actualmente no contamos con Punto Volcán para esta búsqueda.')
            return
        }

        const puntoEncontrado = puntosVolcan.find(punto =>
            punto.region === region && punto.comuna === comuna && punto.zonaId === idZona
        )

        setZonaSeleccionada(idZona)
        setPuntoSeleccionado(puntoEncontrado && puntoEncontrado.id || null)
        setVersionSeleccion(version => version + 1)
        desplazarAZona()
    }

    // Abre el primer punto de la zona al elegirla desde el directorio
    const seleccionarZona = (idZona) => {
        const primerPunto = puntosVolcan.find(punto => punto.zonaId === idZona)

        setZonaSeleccionada(idZona)
        setPuntoSeleccionado(primerPunto && primerPunto.id || null)
        setVersionSeleccion(version => version + 1)
        desplazarAZona()
    }

    // Selecciona desde el mapa el punto y los filtros relacionados
    const seleccionarPunto = (punto) => {
        setZonaSeleccionada(punto.zonaId)
        setPuntoSeleccionado(punto.id)
        setVersionSeleccion(version => version + 1)
        setRegion(punto.region)
        setComuna(punto.comuna)
        desplazarAZona()
    }

    const zonaActiva = zonasVolcan.find(zona => zona.id === zonaSeleccionada)
    const comunasDisponibles = diccionarioComunas[region] || []
    const puntosZona = puntosVolcan.filter(punto => punto.zonaId === zonaSeleccionada)
    const zonasDisponibles = region && zonasVolcan.filter(zona => zona.region === region) || zonasVolcan

    // Actualiza la comuna sin conservar un marcador seleccionado previamente
    const cambiarComuna = (evento) => {
        setComuna(evento.target.value)
        setPuntoSeleccionado(null)
    }

    // Regresa al listado de zonas de la región seleccionada
    const regresarListado = () => {
        setZonaSeleccionada(null)
        setPuntoSeleccionado(null)
        if (cambiarAncla) cambiarAncla('#seccion-busqueda')

    }

    return (
        <SucursalesContenido
            region={region}
            comuna={comuna}
            zonaSeleccionada={zonaSeleccionada}
            puntoSeleccionado={puntoSeleccionado}
            versionSeleccion={versionSeleccion}
            zonaActiva={zonaActiva}
            comunasDisponibles={comunasDisponibles}
            puntosZona={puntosZona}
            zonasDisponibles={zonasDisponibles}
            regionesVolcan={regionesVolcan}
            MapaSucursales={MapaSucursalesContainer}
            cambiarRegion={cambiarRegion}
            cambiarComuna={cambiarComuna}
            buscarZona={buscarZona}
            seleccionarZona={seleccionarZona}
            seleccionarPunto={seleccionarPunto}
            regresarListado={regresarListado}
        />
    )
}

export default SucursalesContainer
