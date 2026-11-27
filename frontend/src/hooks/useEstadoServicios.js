import { useEffect, useState } from 'react'
import { fallosServicios } from '../services/estadoServicios'

// Consulta los cambios de disponibilidad sin desmontar la aplicación
export default function useEstadoServicios() {
    const [fallos, setFallos] = useState(fallosServicios)

    useEffect(() => {
        function actualizar() {
            setFallos(fallosServicios)
        }
        actualizar()
        window.addEventListener('estado-servicios', actualizar)
        return () => window.removeEventListener('estado-servicios', actualizar)
    }, [])

    return fallos
}
