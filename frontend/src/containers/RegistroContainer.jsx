import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { diccionarioComunas, regionesVolcan } from '../services/sucursalesApi'
import { validarFormularioRegistro } from '../utils/validacionesAutenticacion'
import RegistroContenido from '../components/organisms/RegistroContenido'

// Valores iniciales correspondientes a los datos solicitados para el registro
const datosIniciales = {
    rutRegistro: '',
    nombreRegistro: '',
    apellidoPaternoRegistro: '',
    apellidoMaternoRegistro: '',
    passwordRegistro: '',
    passwordConfirmRegistro: '',
    telefonoRegistro: '',
    correoRegistro: '',
    correoConfirmRegistro: '',
    regionRegistro: '',
    comunaRegistro: '',
    calleRegistro: '',
    terminosRegistro: false
}

// Administra la información y las validaciones de registro
const RegistroContainer = () => {
    const { registrar } = useAuth()
    const navigate = useNavigate()
    const [datos, setDatos] = useState(datosIniciales)
    const [errores, setErrores] = useState({})
    const [mensajeRegistro, setMensajeRegistro] = useState('')
    const comunasDisponibles = diccionarioComunas[datos.regionRegistro] || []

    // Actualiza el campo seleccionado sin impedir entradas que deban validarse
    const actualizarCampo = (nombre, valor) => {
        setDatos(actual => {
            const actualizados = { ...actual, [nombre]: valor }
            if (nombre === 'regionRegistro') actualizados.comunaRegistro = ''
            return actualizados
        })
        setErrores(actual => {
            const actualizados = { ...datos, [nombre]: valor }
            if (nombre === 'regionRegistro') actualizados.comunaRegistro = ''
            const erroresActuales = validarFormularioRegistro(actualizados)
            const nuevosErrores = { ...actual, [nombre]: erroresActuales[nombre] }
            if (nombre === 'comunaRegistro' && valor) {
                const comunas = diccionarioComunas[actualizados.regionRegistro] || []
                if (!comunas.some(comuna => comuna.valor === valor)) {
                    nuevosErrores.comunaRegistro = 'Seleccione una comuna válida de la región.'
                }
            }
            if (nombre === 'regionRegistro') nuevosErrores.comunaRegistro = ''
            return nuevosErrores
        })
        setMensajeRegistro('')
    }

    // Revisa los datos conforme la persona completa cada campo
    const validarCampo = (nombre) => {
        const resultado = validarFormularioRegistro(datos)
        setErrores(actual => ({ ...actual, [nombre]: resultado[nombre] }))
    }

    // Verifica el formulario antes de registrar al cliente
    const handleRegistro = async (evento) => {
        evento.preventDefault()
        const erroresActuales = validarFormularioRegistro(datos)

        if (datos.comunaRegistro && !comunasDisponibles.some(comuna => comuna.valor === datos.comunaRegistro)) {
            erroresActuales.comunaRegistro = 'Seleccione una comuna válida de la región.'
        }

        setErrores(erroresActuales)
        if (Object.values(erroresActuales).some(Boolean)) {
            setMensajeRegistro('Por favor, corrige los errores antes de continuar.')
            return
        }

        const resultado = await registrar(datos)
        if (!resultado.exito) {
            setMensajeRegistro(resultado.mensaje)
            return
        }

        navigate('/login', { state: { mensaje: 'Cuenta registrada correctamente. Inicia sesión con tu correo y contraseña.' } })
    }

    return (
        <RegistroContenido
            datos={datos}
            errores={errores}
            mensajeRegistro={mensajeRegistro}
            comunasDisponibles={comunasDisponibles}
            regionesVolcan={regionesVolcan}
            actualizarCampo={actualizarCampo}
            validarCampo={validarCampo}
            handleRegistro={handleRegistro}
        />
    )
}

export default RegistroContainer
