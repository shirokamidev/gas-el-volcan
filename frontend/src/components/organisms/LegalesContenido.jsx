import { Link } from 'react-router-dom'
import legalesData from '../../data/legalesData'
import TextoConFormato from '../atoms/TextoConFormato'

// Secciones y textos conservados de Términos y Privacidad de Gas El Volcán
function LegalesContenido() {
    return (
        <main>
            <section className="legales-hero">
                <div className="legales-hero-fondo">
                    <div className="legales-hero-contenido limite-ancho">
                        <h1 className="text-white fw-bold">Términos y Políticas</h1>
                        <p>Transparencia, seguridad y compromiso en nuestros servicios.</p>
                    </div>
                </div>
            </section>

            <section className="seccion-legales contenedor">
                {legalesData.map((seccion, indice) => {
                    let id = 'terminos'
                    if (indice === 1) id = 'privacidad'
                    return (
                        <article key={id} id={id} className="bloque-legal">
                            <h2 className="titulo-legal fw-bold">{seccion.titulo}</h2>
                            {seccion.partes.filter(Boolean).map((parte, indiceParte) => {
                                if (parte.tipo === 'h3') {
                                    return <h3 key={indiceParte}>{parte.texto}</h3>
                                }
                                if (parte.tipo === 'lista') {
                                    return (
                                        <ul key={indiceParte}>
                                            {parte.items.map((texto, indiceTexto) => (
                                                <li key={indiceTexto}>
                                                    <TextoConFormato fragmentos={texto.fragmentos} texto={texto.texto} />
                                                </li>
                                            ))}
                                        </ul>
                                    )
                                }
                                return (
                                    <p key={indiceParte}>
                                        <TextoConFormato fragmentos={parte.fragmentos} texto={parte.texto} />
                                    </p>
                                )
                            })}
                        </article>
                    )
                })}
            </section>
        </main>
    )
}
export default LegalesContenido
