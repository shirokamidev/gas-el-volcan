import { useState } from 'react'
import NosotrosContenido from '../components/organisms/NosotrosContenido'

// Controla la información expandida de misión y visión
function NosotrosContainer() {
    const [propositoActivo, setPropositoActivo] = useState(null)

    const cambiarProposito = (proposito) => {
        if (proposito !== 'mision' && proposito !== 'vision') return
        setPropositoActivo(actual => {
            if (actual === proposito) return null
            return proposito
        })
    }

    return (
        <NosotrosContenido
            propositoActivo={propositoActivo}
            cambiarProposito={cambiarProposito}
        />
    )
}

export default NosotrosContainer
