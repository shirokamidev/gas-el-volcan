import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, Polyline, CircleMarker, Marker, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { Truck, MapPin } from 'lucide-react'
import { calcularRecorrido } from '../../utils/calcularRecorrido'
import { duracionRecorrido, obtenerExtremosRecorrido, solicitarRutaPorCalles } from '../../services/recorridosApi'

// Recorrido y posición del despacho
const iconoCamion = L.divIcon({
    className: 'icono-camion-leaflet',
    html: `<span class="camion-marcador" aria-label="Vehículo de reparto">
        <svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor"
            stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 17h4V5H2v12h3"/><path d="M14 9h4l4 4v4h-3"/>
            <circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/>
        </svg>
    </span>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22]
})

function AjustarMapa({ posiciones }) {
    const mapa = useMap()
    useEffect(() => {
        mapa.invalidateSize()
        mapa.fitBounds(posiciones, { padding: [35, 35], maxZoom: 15 })
        if (typeof mapa.getContainer !== 'function') return
        const actualizarTamano = () => mapa.invalidateSize({ pan: false })
        const contenedor = mapa.getContainer()
        let observador = null
        if (typeof ResizeObserver !== 'undefined') {
            observador = new ResizeObserver(actualizarTamano)
            observador.observe(contenedor)
        }
        window.addEventListener('resize', actualizarTamano)
        return () => {
            if (observador) observador.disconnect()
            window.removeEventListener('resize', actualizarTamano)
        }
    }, [mapa, posiciones])
    return null
}

function MapaPedido({ orden }) {
    const extremos = useMemo(() => {
        try {
            return obtenerExtremosRecorrido(orden.comuna, orden.region)
        } catch (error) {
            return null
        }
    }, [orden.comuna, orden.region])

    if (!extremos) {
        return <p role="alert">No se encuentra disponible la ubicación del despacho.</p>
    }

    return <MapaRecorrido orden={orden} extremos={extremos} />
}

function MapaRecorrido({ orden, extremos }) {
    const [ruta, setRuta] = useState([])
    const [mensajeRuta, setMensajeRuta] = useState('Calculando trayecto por calles…')
    const [ahora, setAhora] = useState(Date.now())

    useEffect(() => {
        const controlador = new AbortController()
        setRuta([])
        setMensajeRuta('Calculando trayecto por calles…')
        solicitarRutaPorCalles(extremos.origen, extremos.destino, controlador.signal)
            .then(posiciones => {
                const puntos = []
                if (Array.isArray(posiciones)) {
                    for (const punto of posiciones) {
                        if (Array.isArray(punto) && punto.length === 2 && punto.every(Number.isFinite)) {
                            puntos.push(punto)
                        }
                    }
                }
                if (puntos.length === 1 && Array.isArray(extremos.destino) && extremos.destino.every(Number.isFinite)) {
                    puntos.push(extremos.destino)
                }
                if (puntos.length < 2) {
                    setRuta([])
                    setMensajeRuta('No se pudo cargar el trayecto del pedido.')
                    return
                }
                setRuta(puntos)
                setMensajeRuta('')
            })
            .catch(error => {
                if (error.name === 'AbortError') return
                setMensajeRuta('No se pudo consultar una ruta por calles. Inténtalo nuevamente más tarde.')
            })
        return () => controlador.abort()
    }, [extremos])

    useEffect(() => {
        const intervalo = window.setInterval(() => setAhora(Date.now()), 1000)
        return () => window.clearInterval(intervalo)
    }, [])

    const inicio = orden.inicioRecorrido || ahora
    const avance = Math.min(1, Math.max(0, (ahora - inicio) / duracionRecorrido))
    const segundosRestantes = Math.max(0, Math.ceil(duracionRecorrido * (1 - avance) / 1000))
    const minutosRestantes = Math.floor(segundosRestantes / 60)
    const segundosFormateados = String(segundosRestantes % 60).padStart(2, '0')
    let posicion = extremos.origen
    let visitados = []
    if (ruta.length > 1) {
        const progreso = calcularRecorrido(ruta, avance)
        posicion = progreso.posicion
        visitados = progreso.visitados
    }

    return (
        <section className="seguimiento-mapa-panel">
            <div className="seguimiento-mapa-cabecera">
                <div>
                    <span className="etiqueta-capsula"><Truck size={15} /> EN CAMINO</span>
                    <h3>Tu pedido está en camino</h3>
                    <p>Sale desde {extremos.nombrePunto} hacia el sector de entrega.</p>
                    {orden.vehiculo && <p className="seguimiento-identificacion-vehiculo"><Truck size={15} aria-hidden="true" /><span>Patente del vehículo: <strong>{orden.vehiculo}</strong></span></p>}
                </div>
                <span className="seguimiento-paso">Tiempo restante estimado: {minutosRestantes}:{segundosFormateados} min</span>
                <progress className="seguimiento-progreso" value={avance} max={1} aria-label="Avance estimado del despacho" />
            </div>
            {mensajeRuta && <p className="seguimiento-espera" role="status">{mensajeRuta}</p>}
            {ruta.length > 1 && (
                <div className="seguimiento-mapa-leaflet" aria-label="Mapa de desplazamiento por calles">
                    <MapContainer center={posicion} zoom={13} scrollWheelZoom={false} className="mapa-pedido">
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Polyline positions={ruta} pathOptions={{ color: '#8bb8da', weight: 5 }} />
                        <Polyline positions={visitados} pathOptions={{ color: '#004b87', weight: 6 }} />
                        <CircleMarker center={ruta[0]} radius={7} pathOptions={{ color: '#fff', fillColor: '#004b87', fillOpacity: 1 }}>
                            <Tooltip>{extremos.nombrePunto}</Tooltip>
                        </CircleMarker>
                        <CircleMarker center={ruta[ruta.length - 1]} radius={9} pathOptions={{ color: '#fff', fillColor: '#f37021', fillOpacity: 1 }}>
                            <Tooltip>Sector de entrega</Tooltip>
                        </CircleMarker>
                        <Marker position={posicion} icon={iconoCamion}>
                            <Tooltip direction="top">Vehículo en ruta</Tooltip>
                        </Marker>
                        <AjustarMapa posiciones={ruta} />
                    </MapContainer>
                </div>
            )}
            <div className="seguimiento-leyenda">
                <span><Truck size={16} /> Vehículo</span>
                <span><MapPin size={16} /> Sector de entrega</span>
            </div>
        </section>
    )
}

export default MapaPedido
