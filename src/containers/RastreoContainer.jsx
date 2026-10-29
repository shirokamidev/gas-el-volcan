import { useSearchParams } from 'react-router-dom'
import RastreoContenido from '../components/organisms/RastreoContenido'
import { useState } from 'react'
import { useOrdenes } from '../context/OrdenesContext'
import { consultarOrden } from '../services/almacenamientoOrdenes'
import { validarRutConsulta, validarNumeroPedido } from '../utils/validacionesPedidos'

// El mapa no se monta hasta validar la combinación de RUT y número de pedido
function RastreoContainer() {
    const { ordenes } = useOrdenes()
    const [parametros, setParametros] = useSearchParams()
    const [rut, setRut] = useState('')
    const [numero, setNumero] = useState(parametros.get('numero') || '')
    const [ordenEncontrada, setOrdenEncontrada] = useState(null)
    const [errores, setErrores] = useState({})
    const [mensaje, setMensaje] = useState('')
    const [mostrarResumenErrores, setMostrarResumenErrores] = useState(false)

    function consultarOtroPedido() {
        setRut('')
        setNumero('')
        setOrdenEncontrada(null)
        setErrores({})
        setMensaje('')
        setMostrarResumenErrores(false)
        if (parametros.has('numero')) {
            const siguientes = new URLSearchParams(parametros)
            siguientes.delete('numero')
            setParametros(siguientes, { replace: true })
        }
        const formulario = document.getElementById('rut-rastreo')
        if (formulario) formulario.focus()
    }

    function cambiarRut(valor) {
        setRut(valor)
        setOrdenEncontrada(null)
        setMensaje('')
        setErrores(actual => ({ ...actual, rut: validarRutConsulta(valor) }))
    }

    function cambiarNumero(valor) {
        setNumero(valor)
        setOrdenEncontrada(null)
        setMensaje('')
        setErrores(actual => ({ ...actual, numero: validarNumeroPedido(valor) }))
    }

    function buscar(evento) {
        evento.preventDefault()
        setMostrarResumenErrores(true)
        const erroresActuales = { rut: validarRutConsulta(rut), numero: validarNumeroPedido(numero) }
        setErrores(erroresActuales)
        setOrdenEncontrada(null)
        setMensaje('')
        if (erroresActuales.rut || erroresActuales.numero) return
        const resultado = consultarOrden(numero, rut, ordenes)
        const soloDigitosRut = valor => String(valor || '').replace(/[^0-9kK]/g, '').toUpperCase()
        if (resultado && soloDigitosRut(resultado.rut) !== soloDigitosRut(rut)) {
            setMensaje('El pedido no coincide con los datos consultados.')
            return
        }
        if (!resultado) {
            setMensaje('No encontramos un pedido que coincida con esos datos. Revísalos e inténtalo nuevamente.')
            return
        }
        setOrdenEncontrada(resultado)
    }

    let ordenVigente = null
    if (ordenEncontrada) {
        ordenVigente = ordenes.find(orden => orden && orden.numero === ordenEncontrada.numero && String(orden.rut).replace(/[^0-9kK]/g, "").toUpperCase() === String(rut).replace(/[^0-9kK]/g, "").toUpperCase()) || null
    }
    return (
        <RastreoContenido
            rut={rut}
            numero={numero}
            setRut={cambiarRut}
            setNumero={cambiarNumero}
            setOrdenEncontrada={setOrdenEncontrada}
            errores={errores}
            mostrarResumenErrores={mostrarResumenErrores}
            mensaje={mensaje}
            buscar={buscar}
            ordenEncontrada={ordenVigente}
            consultarOtroPedido={consultarOtroPedido}
        />
    )
}
export default RastreoContainer
