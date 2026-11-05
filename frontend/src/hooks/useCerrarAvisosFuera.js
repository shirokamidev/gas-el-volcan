import { useEffect } from 'react'

// Cierra visualmente los errores al pulsar fuera de cada formulario.
// La validación permanece intacta y los avisos reaparecen al editar o enviar.
function useCerrarAvisosFuera() {
    useEffect(() => {
        function cerrarAlSalir(evento) {
            document.querySelectorAll('form').forEach(formulario => {
                if (!formulario.contains(evento.target)) {
                    formulario.classList.add('avisos-validacion-ocultos')
                }
            })
        }

        function reactivarAlInteractuar(evento) {
            const formulario = evento.target.closest('form')
            if (formulario) formulario.classList.remove('avisos-validacion-ocultos')
        }

        document.addEventListener('pointerdown', cerrarAlSalir, true)
        document.addEventListener('input', reactivarAlInteractuar, true)
        document.addEventListener('change', reactivarAlInteractuar, true)
        document.addEventListener('submit', reactivarAlInteractuar, true)

        return () => {
            document.removeEventListener('pointerdown', cerrarAlSalir, true)
            document.removeEventListener('input', reactivarAlInteractuar, true)
            document.removeEventListener('change', reactivarAlInteractuar, true)
            document.removeEventListener('submit', reactivarAlInteractuar, true)
        }
    }, [])
}

export default useCerrarAvisosFuera
