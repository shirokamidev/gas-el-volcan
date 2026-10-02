import imagenRepartidor from '../../assets/images/nosotros/repartidor-gas-volcan.png'
import imagenMision from '../../assets/images/nosotros/fondo-mision.jpg'
import imagenVision from '../../assets/images/nosotros/fondo-vision.jpg'
import imagenBenjaminAliste from '../../assets/images/equipo/benjamin-a.png'
import imagenJesus from '../../assets/images/equipo/jesus.jpeg'
import imagenBenjaminMora from '../../assets/images/equipo/benjamin-m.jpeg'

const propositos = [
    {
        id: 'mision',
        titulo: 'Misión',
        imagen: imagenMision,
        descripcion: 'Proveer distribución de gas licuado segura y oportuna a clientes residenciales y comerciales en Chillán y comunas aledañas. Nos comprometemos a entregar un servicio enfocado en la rapidez de despacho y la tranquilidad del cliente.'
    },
    {
        id: 'vision',
        titulo: 'Visión',
        imagen: imagenVision,
        descripcion: 'Consolidarnos como la distribuidora de gas a domicilio líder en la Región de Ñuble, destacando por nuestra innovación tecnológica para la gestión de pedidos en tiempo real y un sólido compromiso con la seguridad.'
    }
]

const integrantes = [
    {
        usuario: 'shirokamidev',
        nombre: 'Benjamín Aliste',
        rol: 'Ingeniería Frontend y UI/UX',
        descripcion: 'Desarrollo de interfaces responsive con React, diseño Mobile First y componentes reutilizables mediante Atomic Design.',
        imagen: imagenBenjaminAliste
    },
    {
        usuario: 'Jesusamayap',
        nombre: 'Jesús Amaya',
        rol: 'Lógica de Negocio y Persistencia',
        descripcion: 'Gestión de estados, validaciones y datos en React. Formularios con React Bootstrap y pruebas unitarias con Vitest.',
        imagen: imagenJesus
    },
    {
        usuario: 'nNoriega-K',
        nombre: 'Benjamín Mora',
        rol: 'Aseguramiento de Calidad y Documentación',
        descripcion: 'Operaciones CRUD, revisión de funcionalidades y documentación técnica de la Especificación de Requisitos de Software (ERS) y del informe de cobertura de testing.',
        imagen: imagenBenjaminMora
    }
]

// Historia de la empresa y tarjetas de misión y visión
function NosotrosContenido({ propositoActivo, cambiarProposito }) {
    return (
        <main className="pagina-nosotros">
            <section className="nosotros-hero">
                <div className="nosotros-hero-fondo">
                    <div className="nosotros-hero-contenido limite-ancho">
                        <h1 className="texto-blanco fw-bold">Conoce más sobre Gas El Volcán</h1>
                    </div>
                </div>
            </section>

            <section id="quienes-somos" className="seccion-quienes-somos contenedor">
                <div className="grilla-quienes-somos">
                    <div className="quienes-somos-texto">
                        <h2 className="fw-bold">¿Quiénes somos?</h2>
                        <p>Somos una empresa familiar fundada en 1998 en la ciudad de Chillán, dedicados con orgullo a la distribución de gas licuado a domicilio en toda la Región de Ñuble.</p>
                        <p>Desde nuestros inicios, nuestro compromiso ha sido llevar una energía limpia y segura a hogares, comercios y Pymes, operando siempre bajo los valores de la confianza y el trato cercano con nuestra comunidad.</p>
                        <p>Hoy, con más de dos décadas de trayectoria, nos estamos modernizando. Estamos implementando nuevas herramientas tecnológicas para agilizar nuestros despachos, optimizar nuestra red de distribución y brindarte un servicio más eficiente en tiempo real, manteniendo la misma calidez y compromiso de siempre.</p>
                    </div>
                    <div className="quienes-somos-imagen">
                        <img src={imagenRepartidor} alt="Repartidor de Gas El Volcán entregando un cilindro" loading="lazy" />
                    </div>
                </div>
            </section>

            <section id="mision-vision" className="seccion-proposito">
                <div className="contenedor">
                    <h2 className="fw-bold titulo-centrado">Nuestro propósito es Potenciar el Desarrollo Regional</h2>
                    <div className="grilla-proposito">
                        {propositos.map(proposito => (
                            <article className="tarjeta-mv" key={proposito.id}>
                                <input
                                    type="checkbox"
                                    id={`mv-${proposito.id}`}
                                    className="mv-checkbox"
                                    checked={propositoActivo === proposito.id}
                                    aria-expanded={propositoActivo === proposito.id}
                                    onChange={() => cambiarProposito(proposito.id)}
                                />
                                <label className="mv-label" htmlFor={`mv-${proposito.id}`}>
                                    <img className="mv-fondo" src={proposito.imagen} alt="" loading="lazy" />
                                    <span className="mv-capa-color" />
                                    <span className="mv-contenido">
                                        <h3 className="fw-bold">{proposito.titulo}</h3>
                                        <span className="ver-mas">Ver más</span>
                                        <span className="mv-texto">{proposito.descripcion}</span>
                                    </span>
                                </label>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="seccion-equipo">
                <div className="contenedor">
                    <h2 className="fw-bold titulo-centrado">Equipo de Desarrollo</h2>
                    <p className="subtitulo-centrado">Conoce a las personas que trabajan para mejorar la atención, los servicios y la experiencia de nuestros clientes.</p>
                    <div className="grilla-equipo">
                        {integrantes.map(integrante => (
                            <article className="tarjeta-miembro" key={integrante.usuario}>
                                <div className="miembro-foto-contenedor">
                                    <img src={integrante.imagen} alt={integrante.nombre} className="foto-perfil" loading="lazy" />
                                </div>
                                <h3 className="fw-bold">{integrante.usuario}</h3>
                                <p className="miembro-nombre">{integrante.nombre}</p>
                                <p className="miembro-rol">{integrante.rol}</p>
                                <p className="miembro-desc">{integrante.descripcion}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}

export default NosotrosContenido
