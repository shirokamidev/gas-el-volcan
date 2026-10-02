import { useEffect, useRef } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet'

// Centra el mapa y abre la burbuja del punto seleccionado
const CentrarZona = ({ regionSeleccionada, zonaSeleccionada, puntoSeleccionado, versionSeleccion, puntosVolcan, zonasVolcan, centroMapaVolcan, marcadores }) => {
    const mapa = useMap()

    useEffect(() => {
        mapa.stop()
        mapa.invalidateSize({ pan: false })
        mapa.closePopup()

        const punto = puntosVolcan.find(item => item.id === puntoSeleccionado)

        if (punto) {
            // Abre la burbuja cuando el mapa termina de acercarse al nuevo punto
            const abrirBurbuja = () => {
                marcadores.current.get(punto.id) && marcadores.current.get(punto.id).openPopup()
            }

            // Permite volver a abrir la burbuja sin repetir el movimiento
            const mismoLugar = mapa.distance(mapa.getCenter(), punto.posicion) < 20
                && Math.abs(mapa.getZoom() - 13) < 0.1

            if (mismoLugar) {
                const fotograma = window.requestAnimationFrame(abrirBurbuja)
                return () => window.cancelAnimationFrame(fotograma)
            }

            // Movimiento del mapa al cambiar de sucursal
            mapa.once('moveend', abrirBurbuja)
            mapa.flyTo(punto.posicion, 13, { duration: 1.25 })

            return () => mapa.off('moveend', abrirBurbuja)
        }

        const zona = zonasVolcan.find(item => item.id === zonaSeleccionada)

        if (zona) {
            mapa.flyTo(zona.posicionReferencia, zona.zoom, { duration: 0.8 })
            return
        }

        // Mantiene el mismo encuadre al elegir una región o regresar al listado
        if (regionSeleccionada) {
            const ubicacionesRegion = puntosVolcan
                .filter(item => item.region === regionSeleccionada)
                .map(item => item.posicion)

            if (ubicacionesRegion.length > 1) {
                mapa.flyToBounds(ubicacionesRegion, {
                    padding: [40, 40],
                    maxZoom: 12,
                    duration: 1.25
                })
                return
            }

            if (ubicacionesRegion.length === 1) {
                mapa.flyTo(ubicacionesRegion[0], 12, { duration: 1.25 })
                return
            }
        }

        // Vuelve a la vista general cuando no hay ninguna región seleccionada
        mapa.flyTo(centroMapaVolcan, 10, { duration: 1.25 })
    }, [mapa, regionSeleccionada, zonaSeleccionada, puntoSeleccionado, versionSeleccion, puntosVolcan, zonasVolcan, centroMapaVolcan, marcadores])

    return null
}

// Mapa interactivo para visualizar los puntos de atención
const MapaSucursales = ({ regionSeleccionada, zonaSeleccionada, puntoSeleccionado, versionSeleccion, onSeleccionarPunto, puntosVisibles, puntosVolcan, zonasVolcan, centroMapaVolcan }) => {
    const marcadores = useRef(new Map())

    // Actualiza el punto seleccionado cuando se pulsa un marcador
    const seleccionarMarcador = (punto, evento) => {
        evento.target.closeTooltip()
        onSeleccionarPunto(punto)
    }

    return (
        <div className="mapa-contenedor">
            <MapContainer
                center={centroMapaVolcan}
                zoom={10}
                zoomSnap={0.25}
                scrollWheelZoom={false}
                className="mapa-leaflet"
                aria-label="Mapa interactivo de puntos de atención"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    maxZoom={19}
                />

                <CentrarZona
                    regionSeleccionada={regionSeleccionada}
                    zonaSeleccionada={zonaSeleccionada}
                    puntoSeleccionado={puntoSeleccionado}
                    versionSeleccion={versionSeleccion}
                    puntosVolcan={puntosVolcan}
                    zonasVolcan={zonasVolcan}
                    centroMapaVolcan={centroMapaVolcan}
                    marcadores={marcadores}
                />

                {/* Marcadores de los puntos de atención del directorio */}
                {puntosVisibles.filter(punto => punto && Array.isArray(punto.posicion) && punto.posicion.length === 2 && punto.posicion.every(coordenada => typeof coordenada === 'number' && Number.isFinite(coordenada))).map(punto => (
                    <CircleMarker
                        key={punto.id}
                        ref={marcador => {
                            if (marcador) marcadores.current.set(punto.id, marcador)
                            else marcadores.current.delete(punto.id)
                        }}
                        center={punto.posicion}
                        radius={puntoSeleccionado === punto.id && 11 || 8}
                        bubblingMouseEvents={false}
                        pathOptions={{
                            color: '#ffffff',
                            weight: 2,
                            fillColor: (puntoSeleccionado === punto.id || zonaSeleccionada === punto.zonaId) && '#004b87' || '#f37021',
                            fillOpacity: 0.95
                        }}
                        eventHandlers={{ click: evento => seleccionarMarcador(punto, evento) }}
                    >
                        <Tooltip>{punto.nombre}</Tooltip>
                        <Popup autoClose autoPan closeOnClick={false}>
                            <strong>{punto.nombre}</strong>
                            <p className="mb-1">{punto.referencia}</p>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    )
}

export default MapaSucursales
