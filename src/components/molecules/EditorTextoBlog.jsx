import { useEffect, useRef, useState } from 'react'
import { Bold, Italic, Underline, Strikethrough, Link2, Unlink, Eraser } from 'lucide-react'
import { convertirTextoBlog, cambiarFormatoBlog, consultarFormatoBlog, unirFragmentosBlog, validarEnlaceBlog } from '../../utils/formatoBlog'

const herramientas = [
    { nombre: 'negrita', etiqueta: 'Negrita', icono: Bold },
    { nombre: 'cursiva', etiqueta: 'Cursiva', icono: Italic },
    { nombre: 'subrayado', etiqueta: 'Subrayado', icono: Underline },
    { nombre: 'tachado', etiqueta: 'Tachado', icono: Strikethrough }
]

// Lee el texto y los formatos permitidos del editor
function leerContenido(elemento) {
    const fragmentos = []
    function leerNodo(nodo, formato) {
        if (nodo.nodeType === Node.TEXT_NODE) {
            fragmentos.push({ texto: nodo.textContent, ...formato })
            return
        }
        const formatoNodo = { ...formato }
        if (nodo.nodeName === 'STRONG' || nodo.nodeName === 'B') formatoNodo.negrita = true
        if (nodo.nodeName === 'EM' || nodo.nodeName === 'I') formatoNodo.cursiva = true
        if (nodo.nodeName === 'U') formatoNodo.subrayado = true
        if (nodo.nodeName === 'S' || nodo.nodeName === 'STRIKE') formatoNodo.tachado = true
        if (nodo.nodeName === 'A' && validarEnlaceBlog(nodo.getAttribute('href'))) formatoNodo.enlace = nodo.getAttribute('href')
        for (const hijo of nodo.childNodes) leerNodo(hijo, formatoNodo)
    }
    leerNodo(elemento, { negrita: false })
    return unirFragmentosBlog(fragmentos)
}

// Reconstruye el contenido con texto y etiquetas de formato permitidas
function mostrarContenido(elemento, contenido) {
    elemento.replaceChildren()
    for (const fragmento of convertirTextoBlog(contenido)) {
        let nodo = document.createTextNode(fragmento.texto)
        const etiquetas = { negrita: 'strong', cursiva: 'em', subrayado: 'u', tachado: 's' }
        for (const formato of Object.keys(etiquetas)) {
            if (fragmento[formato]) {
                const destacado = document.createElement(etiquetas[formato])
                destacado.appendChild(nodo)
                nodo = destacado
            }
        }
        if (validarEnlaceBlog(fragmento.enlace)) {
            const enlace = document.createElement('a')
            enlace.setAttribute('href', fragmento.enlace)
            enlace.appendChild(nodo)
            nodo = enlace
        }
        elemento.appendChild(nodo)
    }
}

// Editor visual del contenido de una publicación
function EditorTextoBlog({ etiqueta, texto, cambiar }) {
    const editor = useRef(null)
    const seleccionGuardada = useRef(null)
    const [formato, setFormato] = useState({})
    const [editandoEnlace, setEditandoEnlace] = useState(false)
    const [direccion, setDireccion] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (editor.current && leerContenido(editor.current) !== texto) {
            mostrarContenido(editor.current, texto)
            seleccionGuardada.current = null
            setFormato({})
            setEditandoEnlace(false)
            setError('')
        }
    }, [texto])

    // Guarda la posición del texto seleccionado dentro del editor
    function guardarSeleccion() {
        const seleccion = window.getSelection()
        if (!seleccion || !seleccion.rangeCount) return
        const rango = seleccion.getRangeAt(0)
        if (!editor.current.contains(rango.startContainer) || !editor.current.contains(rango.endContainer)) return
        const anterior = document.createRange()
        anterior.selectNodeContents(editor.current)
        anterior.setEnd(rango.startContainer, rango.startOffset)
        const inicio = anterior.toString().length
        const fin = inicio + rango.toString().length
        seleccionGuardada.current = { inicio, fin }
        setFormato(consultarFormatoBlog(leerContenido(editor.current), inicio, fin))
    }

    // Recupera la selección después de modificar los estilos
    function restaurarSeleccion(seleccion) {
        editor.current.focus()
        const recorrido = document.createTreeWalker(editor.current, NodeFilter.SHOW_TEXT)
        const rango = document.createRange()
        let posicion = 0
        let nodo = recorrido.nextNode()
        let inicioEncontrado = false
        while (nodo) {
            const limite = posicion + nodo.length
            if (!inicioEncontrado && seleccion.inicio <= limite) {
                rango.setStart(nodo, seleccion.inicio - posicion)
                inicioEncontrado = true
            }
            if (seleccion.fin <= limite) {
                rango.setEnd(nodo, seleccion.fin - posicion)
                const seleccionActual = window.getSelection()
                seleccionActual.removeAllRanges()
                seleccionActual.addRange(rango)
                break
            }
            posicion = limite
            nodo = recorrido.nextNode()
        }
    }

    // Aplica o retira el formato del texto seleccionado
    function aplicarFormato(nombre, enlace = '') {
        const seleccion = seleccionGuardada.current
        if (!seleccion || seleccion.inicio === seleccion.fin) {
            setError('Selecciona primero el texto que deseas modificar.')
            return false
        }
        const contenido = cambiarFormatoBlog(leerContenido(editor.current), seleccion.inicio, seleccion.fin, nombre, enlace)
        mostrarContenido(editor.current, contenido)
        cambiar(contenido)
        restaurarSeleccion(seleccion)
        setFormato(consultarFormatoBlog(contenido, seleccion.inicio, seleccion.fin))
        setError('')
        return true
    }

    // Abre el campo de dirección para el texto seleccionado
    function abrirEnlace() {
        const seleccion = seleccionGuardada.current
        if (!seleccion || seleccion.inicio === seleccion.fin) {
            setError('Selecciona primero el texto del enlace.')
            return
        }
        const formatoSeleccionado = consultarFormatoBlog(leerContenido(editor.current), seleccion.inicio, seleccion.fin)
        setDireccion(formatoSeleccionado.enlace || '')
        setEditandoEnlace(true)
        setError('')
    }

    // Valida la dirección antes de asociarla al texto
    function guardarEnlace() {
        if (!validarEnlaceBlog(direccion.trim())) {
            setError('Ingresa una dirección http://, https:// o una ruta de la tienda.')
            return
        }
        if (aplicarFormato('enlace', direccion.trim())) setEditandoEnlace(false)
    }

    // Pega texto plano para impedir que se incorporen estilos externos
    function pegarTexto(evento) {
        evento.preventDefault()
        const seleccion = window.getSelection()
        if (!seleccion || !seleccion.rangeCount) return
        const rango = seleccion.getRangeAt(0)
        if (!editor.current.contains(rango.startContainer) || !editor.current.contains(rango.endContainer)) return
        const textoPegado = evento.clipboardData.getData('text/plain').replace(/[\r\n\t]+/g, ' ')
        rango.deleteContents()
        const nodo = document.createTextNode(textoPegado)
        rango.insertNode(nodo)
        rango.setStartAfter(nodo)
        rango.collapse(true)
        seleccion.removeAllRanges()
        seleccion.addRange(rango)
        cambiar(leerContenido(editor.current))
        guardarSeleccion()
    }

    // Gestiona los atajos de formato del teclado
    function manejarTecla(evento) {
        if (evento.key === 'Enter') evento.preventDefault()
        if (!evento.ctrlKey && !evento.metaKey) return
        const tecla = evento.key.toLowerCase()
        const atajos = { b: 'negrita', i: 'cursiva', u: 'subrayado' }
        if (atajos[tecla]) {
            evento.preventDefault()
            guardarSeleccion()
            aplicarFormato(atajos[tecla])
        }
        if (tecla === 'k') {
            evento.preventDefault()
            guardarSeleccion()
            abrirEnlace()
        }
    }

    return <div className="editor-blog">
        <div className="editor-blog-herramientas" role="toolbar" aria-label="Formato del texto">
            {herramientas.map(herramienta => {
                const Icono = herramienta.icono
                let clase = 'editor-blog-boton'
                if (formato[herramienta.nombre]) clase += ' activo'
                return <button key={herramienta.nombre} type="button" className={clase} title={herramienta.etiqueta} aria-label={herramienta.etiqueta} aria-pressed={Boolean(formato[herramienta.nombre])} onMouseDown={evento => evento.preventDefault()} onClick={() => aplicarFormato(herramienta.nombre)}><Icono size={18} aria-hidden="true" /></button>
            })}
            <span className="editor-blog-separador" aria-hidden="true" />
            <button type="button" className="editor-blog-boton" title="Insertar o editar enlace (Ctrl+K)" aria-label="Insertar o editar enlace" aria-expanded={editandoEnlace} onMouseDown={evento => evento.preventDefault()} onClick={abrirEnlace}><Link2 size={18} aria-hidden="true" /></button>
            <button type="button" className="editor-blog-boton" title="Quitar enlace" aria-label="Quitar enlace" onMouseDown={evento => evento.preventDefault()} onClick={() => aplicarFormato('enlace')}><Unlink size={18} aria-hidden="true" /></button>
            <span className="editor-blog-separador" aria-hidden="true" />
            <button type="button" className="editor-blog-boton" title="Limpiar formato" aria-label="Limpiar formato" onMouseDown={evento => evento.preventDefault()} onClick={() => aplicarFormato('limpiar')}><Eraser size={18} aria-hidden="true" /></button>
        </div>
        {editandoEnlace && <div className="editor-blog-enlace">
            <input type="text" aria-label="Dirección del enlace" placeholder="https://ejemplo.cl" value={direccion} onChange={evento => setDireccion(evento.target.value)} onKeyDown={evento => { if (evento.key === 'Enter') { evento.preventDefault(); guardarEnlace() } }} />
            <button type="button" className="btn btn-sm btn-primary" onClick={guardarEnlace}>Aplicar</button>
            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => { setEditandoEnlace(false); setError('') }}>Cancelar</button>
        </div>}
        <div ref={editor} className="editor-blog-texto" contentEditable suppressContentEditableWarning role="textbox" aria-label={etiqueta} aria-multiline="false" data-placeholder="Escribe aquí el contenido..." onInput={() => { cambiar(leerContenido(editor.current)); guardarSeleccion() }} onMouseUp={guardarSeleccion} onKeyUp={guardarSeleccion} onBlur={guardarSeleccion} onPaste={pegarTexto} onDrop={evento => evento.preventDefault()} onClick={evento => { if (evento.target.closest('a')) evento.preventDefault() }} onKeyDown={manejarTecla} />
        {error && <div className="editor-blog-error" role="alert">{error}</div>}
    </div>
}

export default EditorTextoBlog
