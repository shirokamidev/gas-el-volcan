import { PackageSearch } from 'lucide-react'
import DetalleOrden from './DetalleOrden'

// Consulta y seguimiento de pedidos
function RastreoContenido({ rut, numero, setRut, setNumero, setOrdenEncontrada, errores, mensaje, buscar, ordenEncontrada, mostrarResumenErrores = true, consultarOtroPedido }) {
    const formularioInvalido = Boolean(errores.rut || errores.numero)
    const normalizar = valor => String(valor || '').replace(/[^0-9kK]/g, '').toUpperCase()
    let mostrarOrden = false
    if (ordenEncontrada && normalizar(ordenEncontrada.rut) === normalizar(rut)) mostrarOrden = true
    let idRut = undefined
    let idNumero = undefined
    if (errores.rut) idRut = 'error-rut-rastreo'
    if (errores.numero) idNumero = 'error-numero-rastreo'
    return (
        <main className="pagina-nueva pagina-rastreo">
            <div className="contenedor">
                <section className="rastreo-portada">
                    <h1>Tu pedido, siempre a la vista</h1>
                    <p>Ingresa tus datos para consultar el estado y avance de tu pedido.</p>
                </section>
                <div className="rastreo-distribucion">
                    <aside className="rastreo-lateral">
                        <div className="rastreo-beneficio"><span>01</span><strong>Identifica tu pedido</strong><p>Usa el número entregado al confirmar tu compra.</p></div>
                        <div className="rastreo-beneficio"><span>02</span><strong>Revisa su estado</strong><p>Consulta si está recibido, en preparación, en camino o entregado.</p></div>
                        <div className="rastreo-beneficio"><span>03</span><strong>Explora el trayecto</strong><p>Consulta el recorrido estimado de tu entrega.</p></div>
                    </aside>
                    <section className="panel-nuevo rastreo-formulario">
                        <div className="rastreo-formulario-titulo">
                            <PackageSearch size={27} />
                            <div>
                                <h2>Rastrear mi pedido</h2>
                                <p>Consulta con número de orden y RUT.</p>
                            </div>
                        </div>
                        <form onSubmit={buscar} noValidate>
                            <div className="rastreo-campo">
                                <label htmlFor="rut-rastreo">RUT del destinatario <span className="rastreo-obligatorio">*</span></label>
                                <input id="rut-rastreo" value={rut} placeholder="Ej: 190110222" onChange={evento => { setRut(evento.target.value); setOrdenEncontrada(null) }} aria-invalid={Boolean(errores.rut)} aria-describedby={idRut} required />
                                {errores.rut && <small className="error-nuevo" id="error-rut-rastreo" role="alert">{errores.rut}</small>}
                            </div>
                            <div className="rastreo-campo">
                                <label htmlFor="numero-rastreo">Número de pedido <span className="rastreo-obligatorio">*</span></label>
                                <input id="numero-rastreo" value={numero} placeholder="Ej: GV-483126-751394" onChange={evento => { setNumero(evento.target.value); setOrdenEncontrada(null) }} aria-invalid={Boolean(errores.numero)} aria-describedby={idNumero} required />
                                {errores.numero && <small className="error-nuevo" id="error-numero-rastreo" role="alert">{errores.numero}</small>}
                            </div>
                            {mostrarResumenErrores && formularioInvalido && <p className="rastreo-error-general" role="alert">Revisa los campos marcados antes de consultar.</p>}
                            {mensaje && <p className="rastreo-error-general" role="alert">{mensaje}</p>}
                            <button type="submit" className="boton boton-naranja boton-bloque">CONSULTAR PEDIDO</button>
                        </form>
                    </section>

                </div>
                {mostrarOrden && (
                    <section className="panel-nuevo rastreo-resultado" aria-live="polite">
                        <DetalleOrden key={ordenEncontrada.numero} orden={ordenEncontrada} onConsultarOtro={consultarOtroPedido} mostrarAvisoComprobante />
                    </section>
                )}
            </div>
        </main>
    )
}

export default RastreoContenido
