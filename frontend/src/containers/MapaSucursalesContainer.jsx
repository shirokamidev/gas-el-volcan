import MapaSucursales from '../components/organisms/MapaSucursales'
import { centroMapaVolcan, puntosVolcan, zonasVolcan, regionesVolcan } from '../services/sucursalesApi'

// Selecciona los puntos disponibles antes de dibujar el mapa
function MapaSucursalesContainer({ regionSeleccionada, zonaSeleccionada, puntoSeleccionado, versionSeleccion, onSeleccionarPunto }) {
    // Muestra solamente los puntos de la región elegida en el buscador
    let region = regionSeleccionada
    const textoRegion = String(regionSeleccionada || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    const encontrada = regionesVolcan.find(item =>
        item.texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes(textoRegion)
    )
    if (encontrada && textoRegion) region = encontrada.valor
    let puntosVisibles = puntosVolcan
    if (region) puntosVisibles = puntosVolcan.filter(punto => punto.region === region)

    return (
        <MapaSucursales
            regionSeleccionada={regionSeleccionada}
            zonaSeleccionada={zonaSeleccionada}
            puntoSeleccionado={puntoSeleccionado}
            versionSeleccion={versionSeleccion}
            onSeleccionarPunto={onSeleccionarPunto}
            puntosVisibles={puntosVisibles}
            puntosVolcan={puntosVolcan}
            zonasVolcan={zonasVolcan}
            centroMapaVolcan={centroMapaVolcan}
        />
    )
}

export default MapaSucursalesContainer
