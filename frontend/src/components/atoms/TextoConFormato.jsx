import { convertirTextoBlog, validarEnlaceBlog } from '../../utils/formatoBlog'

// Presenta el texto de los blogs con los formatos y enlaces permitidos
function TextoConFormato({ texto, fragmentos: fragmentosGuardados }) {
    if (typeof texto !== 'string' && !Array.isArray(fragmentosGuardados)) return texto
    let fragmentos = convertirTextoBlog(texto || '')
    if (Array.isArray(fragmentosGuardados) && fragmentosGuardados.length > 0) {
        fragmentos = fragmentosGuardados.filter(fragmento => fragmento && typeof fragmento.texto === 'string')
    }
    if (fragmentos.length === 1 && !fragmentos[0].negrita && !fragmentos[0].cursiva && !fragmentos[0].subrayado && !fragmentos[0].tachado && !fragmentos[0].enlace) return fragmentos[0].texto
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
