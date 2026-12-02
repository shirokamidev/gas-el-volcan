import { convertirTextoBlog, validarEnlaceBlog } from '../../utils/formatoBlog'

// Presenta el texto de los blogs con los formatos y enlaces permitidos
function TextoConFormato({ texto }) {
    if (typeof texto !== 'string') return texto
    const fragmentos = convertirTextoBlog(texto)
    return fragmentos.map((fragmento, indice) => {
        let contenido = fragmento.texto
        if (fragmento.negrita) contenido = <strong>{contenido}</strong>
        if (fragmento.cursiva) contenido = <em>{contenido}</em>
        if (fragmento.subrayado) contenido = <u>{contenido}</u>
        if (fragmento.tachado) contenido = <s>{contenido}</s>
        if (validarEnlaceBlog(fragmento.enlace)) {
            return <a key={indice} href={fragmento.enlace} target="_blank" rel="noopener noreferrer">{contenido}</a>
        }
        return <span key={indice}>{contenido}</span>
    })
}

export default TextoConFormato
