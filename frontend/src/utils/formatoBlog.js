const marcasFormato = [
    { nombre: 'negrita', marca: '**' },
    { nombre: 'cursiva', marca: '_' },
    { nombre: 'subrayado', marca: '++' },
    { nombre: 'tachado', marca: '~~' }
]

// Comprueba que el enlace utilice una dirección web o una ruta de la tienda
export function validarEnlaceBlog(enlace) {
    if (typeof enlace !== 'string' || !enlace || /[\s\\()[\]<>\x00-\x1f\x7f]/.test(enlace)) return false
    if (enlace.startsWith('/') && !enlace.startsWith('//')) return true
    try {
        const direccion = new URL(enlace)
        return /^https?:\/\//i.test(enlace) && Boolean(direccion.hostname)
    } catch {
        return false
    }
}

// Busca el cierre de una marca sin interpretar caracteres escapados
function buscarCierre(texto, marca, inicio) {
    for (let posicion = inicio; posicion < texto.length; posicion++) {
        if (texto[posicion] === '\\') {
            posicion++
        } else if (texto.startsWith(marca, posicion)) {
            return posicion
        }
    }
    return -1
}

// Convierte las marcas de formato en fragmentos de texto seguros
export function convertirTextoBlog(textoEditor) {
    if (typeof textoEditor !== 'string') return []
    const fragmentos = []

    function leerTexto(texto, formato) {
        let normal = ''
        function guardarNormal() {
            if (normal) fragmentos.push({ texto: normal, ...formato })
            normal = ''
        }
        let posicion = 0
        while (posicion < texto.length) {
            if (texto[posicion] === '\\' && /[\\*_+~\[\]]/.test(texto[posicion + 1] || '')) {
                normal += texto[posicion + 1]
                posicion += 2
                continue
            }
            if (texto[posicion] === '[' && !formato.enlace) {
                const enlace = texto.slice(posicion).match(/^\[((?:\\.|[^\]\\])+)\]\(([^()\s]+)\)/)
                if (enlace && validarEnlaceBlog(enlace[2])) {
                    guardarNormal()
                    leerTexto(enlace[1], { ...formato, enlace: enlace[2] })
                    posicion += enlace[0].length
                    continue
                }
            }
            let aplicado = false
            for (const { nombre, marca } of marcasFormato) {
                if (formato[nombre] || !texto.startsWith(marca, posicion)) continue
                const inicio = posicion + marca.length
                const cierre = buscarCierre(texto, marca, inicio)
                if (cierre <= inicio) continue
                guardarNormal()
                leerTexto(texto.slice(inicio, cierre), { ...formato, [nombre]: true })
                posicion = cierre + marca.length
                aplicado = true
                break
            }
            if (!aplicado) {
                normal += texto[posicion]
                posicion++
            }
        }
        guardarNormal()
    }

    leerTexto(textoEditor, { negrita: false })
    return fragmentos
}

// Une fragmentos contiguos y conserva sus marcas de presentación
export function unirFragmentosBlog(fragmentos) {
    const unidos = []
    for (const fragmento of fragmentos) {
        if (!fragmento.texto) continue
        const anterior = unidos[unidos.length - 1]
        if (anterior && marcasFormato.every(({ nombre }) => Boolean(anterior[nombre]) === Boolean(fragmento[nombre])) && (anterior.enlace || '') === (fragmento.enlace || '')) {
            anterior.texto += fragmento.texto
        } else {
            unidos.push({ ...fragmento })
        }
    }
    let contenido = ''
    for (const fragmento of unidos) {
        let texto = fragmento.texto.replace(/([\\*_+~\[\]])/g, '\\$1')
        for (const { nombre, marca } of marcasFormato) {
            if (fragmento[nombre]) texto = marca + texto + marca
        }
        if (validarEnlaceBlog(fragmento.enlace)) texto = `[${texto}](${fragmento.enlace})`
        contenido += texto
    }
    return contenido
}

// Obtiene los fragmentos incluidos en la selección
function obtenerSeleccion(contenido, inicio, fin) {
    const seleccionados = []
    let posicion = 0
    for (const fragmento of convertirTextoBlog(contenido)) {
        const limite = posicion + fragmento.texto.length
        if (inicio < limite && fin > posicion) seleccionados.push(fragmento)
        posicion = limite
    }
    return seleccionados
}

// Consulta el formato común de los fragmentos seleccionados
export function consultarFormatoBlog(contenido, inicio, fin) {
    const seleccionados = obtenerSeleccion(contenido, inicio, fin)
    const formato = {}
    if (!seleccionados.length) return formato
    for (const { nombre } of marcasFormato) {
        formato[nombre] = seleccionados.every(fragmento => Boolean(fragmento[nombre]))
    }
    const enlace = seleccionados[0].enlace
    if (enlace && seleccionados.every(fragmento => fragmento.enlace === enlace)) formato.enlace = enlace
    return formato
}

// Aplica el formato seleccionado sin modificar el texto ni el resto de sus estilos
export function cambiarFormatoBlog(contenido, inicio, fin, nombre, enlace = '') {
    if (inicio >= fin) return contenido
    const formatoValido = marcasFormato.some(formato => formato.nombre === nombre)
    if (!formatoValido && nombre !== 'enlace' && nombre !== 'limpiar') return contenido
    if (nombre === 'enlace' && enlace && !validarEnlaceBlog(enlace)) return contenido
    const formatoActual = consultarFormatoBlog(contenido, inicio, fin)
    const resultado = []
    let posicion = 0
    for (const fragmento of convertirTextoBlog(contenido)) {
        const limite = posicion + fragmento.texto.length
        const desde = Math.max(0, inicio - posicion)
        const hasta = Math.min(fragmento.texto.length, fin - posicion)
        if (desde < hasta) {
            resultado.push({ ...fragmento, texto: fragmento.texto.slice(0, desde) })
            let seleccionado = { ...fragmento, texto: fragmento.texto.slice(desde, hasta) }
            if (nombre === 'limpiar') {
                seleccionado = { texto: seleccionado.texto, negrita: false }
            } else if (nombre === 'enlace') {
                seleccionado.enlace = enlace
            } else {
                seleccionado[nombre] = !formatoActual[nombre]
            }
            resultado.push(seleccionado)
            resultado.push({ ...fragmento, texto: fragmento.texto.slice(hasta) })
        } else {
            resultado.push(fragmento)
        }
        posicion = limite
    }
    return unirFragmentosBlog(resultado)
}

// Aplica o retira negrita al intervalo seleccionado
export function alternarNegritaBlog(contenido, inicio, fin) {
    return cambiarFormatoBlog(contenido, inicio, fin, 'negrita')
}

// Elimina espacios sobrantes antes de guardar el contenido
export function limpiarTextoBlog(texto) {
    return texto.replace(/\s+/g, ' ').trim()
}
