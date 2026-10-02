// Muestra los dominios admitidos y orienta al completar la parte posterior a @.
function AyudaCorreo({ valor = '', id }) {
    const texto = String(valor || '').trim()
    let ayuda = 'Solo correos con @duoc.cl, @profesor.duoc.cl y @gmail.com'

    if (texto.includes('@')) {
        const dominio = texto.split('@')[1].toLowerCase()
        const permitidos = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com']
        const coincidencias = permitidos.filter(opcion => opcion.startsWith(dominio))
        if (coincidencias.length > 0 && !permitidos.includes(dominio)) {
            ayuda = `Completa con ${coincidencias.map(opcion => '@' + opcion).join(', ')}`
        }
    }

    return <span id={id} className="texto-ayuda ayuda-dominios-correo">{ayuda}</span>
}

export default AyudaCorreo
