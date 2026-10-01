import { Link } from 'react-router-dom'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import imagenSucursal from '../../assets/images/contacto/cliente-sucursal-virtual.jpg'
import AyudaCorreo from '../atoms/AyudaCorreo'

// Presentación de la información y el formulario de contacto
function ContactoContenido({ campos, estadoEnvio, mostrarError, manejarCambio, marcarVisitado, manejarEnvio, codigoCreado, codigoConsulta, manejarCambioCodigo, errorCodigo, consulta, errorConsulta, manejarConsulta, enviando, consultando }) {
    return (
        <>
            {/* Portada de contacto */}
            <section className="contacto-hero">
                <div className="contacto-hero-fondo">
                    <div className="contacto-hero-contenido limite-ancho">
                        <h1 className="texto-blanco fw-bold">Contáctanos</h1>
                        <p className="texto-blanco mb-0">Estamos aquí para resolver tus dudas y ayudarte con tu pedido.</p>
                    </div>
                </div>
            </section>

            {/* Información y formulario de contacto */}
            <section className="seccion-contacto" id="contacto">
                <Container fluid className="contenedor">
                    <Row className="grilla-contacto g-4 g-lg-5 mx-auto">
                        {/* Información de Contacto */}
                        <Col xs={12} lg={6}>
                            <article className="contacto-info">
                                <h2 className="fw-bold">Hablemos</h2>
                                <p>Si tienes consultas sobre nuestros productos, necesitas soporte técnico o quieres dejar un reclamo, contáctanos a través de nuestros canales oficiales.</p>

                                <div className="info-items">
                                    <div className="info-item">
                                        <h3 className="fw-bold">Teléfonos</h3>
                                        <p>Atención al Cliente: +56 800 50 9000</p>
                                        <p>Emergencias 24/7: +56 800 50 9111</p>
                                    </div>

                                    <div className="info-item">
                                        <h3 className="fw-bold">Correo Electrónico</h3>
                                        <p>ayuda@gaselvolcan.cl</p>
                                        <p>reclamos@gaselvolcan.cl</p>
                                    </div>

                                    <div className="info-item">
                                        <h3 className="fw-bold">Casa Matriz y Despachos</h3>
                                        <p>Av. Brasil 450, Chillán, Región de Ñuble.</p>
                                    </div>
                                </div>
                            </article>
                        </Col>

                        {/* Formulario de Contacto */}
                        <Col xs={12} lg={6}>
                            <article className="contacto-formulario-caja">
                                <h2 className="fw-bold">Envíanos un mensaje</h2>

                                <Form id="form-contacto" className="formulario-contacto" noValidate onSubmit={manejarEnvio}
                                    onBlur={evento => {
                                        if (!evento.currentTarget.contains(evento.relatedTarget)) marcarVisitado()
                                    }}>
                                    <Form.Group className="form-grupo" controlId="nombre-contacto">
                                        <Form.Label>Nombre Completo <span className="asterisco">*</span></Form.Label>
                                        <Form.Control type="text" name="nombre" value={campos.nombre} onChange={manejarCambio} onBlur={marcarVisitado} placeholder="Ej: Juan Pérez" autoComplete="name" isInvalid={Boolean(mostrarError('nombre'))} aria-invalid={Boolean(mostrarError('nombre'))} aria-required="true" />
                                        <Form.Control.Feedback type="invalid" className="mensaje-error-input"><strong>{mostrarError('nombre')}</strong></Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="form-grupo" controlId="correo-contacto">
                                        <Form.Label>Correo Electrónico <span className="asterisco">*</span></Form.Label>
                                        <Form.Control type="email" name="correo" value={campos.correo} onChange={manejarCambio} onBlur={marcarVisitado} placeholder="Ej: usuario@gmail.com" autoComplete="email" isInvalid={Boolean(mostrarError('correo'))} aria-required="true" aria-describedby={mostrarError('correo') && 'error-correo-contacto ayuda-correo-contacto' || 'ayuda-correo-contacto'} />
                                        <AyudaCorreo id="ayuda-correo-contacto" valor={campos.correo} />
                                        <Form.Control.Feedback id="error-correo-contacto" type="invalid" className={mostrarError('correo') && 'mensaje-error-input d-block' || 'mensaje-error-input'}><strong>{mostrarError('correo')}</strong></Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="form-grupo" controlId="telefono-contacto">
                                        <Form.Label>Teléfono <span className="asterisco">*</span></Form.Label>
                                        <Form.Control type="text" name="telefono" value={campos.telefono} onChange={manejarCambio} onBlur={marcarVisitado} placeholder="Ej: 912345678" inputMode="numeric" autoComplete="tel-national" aria-required="true" isInvalid={Boolean(mostrarError('telefono'))} aria-invalid={Boolean(mostrarError('telefono'))} />
                                        <Form.Text className="texto-ayuda">Ingresa 9 dígitos numéricos.</Form.Text>
                                        <Form.Control.Feedback type="invalid" className={mostrarError('telefono') && 'mensaje-error-input d-block' || 'mensaje-error-input'}><strong>{mostrarError('telefono')}</strong></Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="form-grupo" controlId="asunto">
                                        <Form.Label>Asunto <span className="asterisco">*</span></Form.Label>
                                        <Form.Select name="asunto" value={campos.asunto} onChange={manejarCambio} onBlur={marcarVisitado} isInvalid={Boolean(mostrarError('asunto'))} aria-invalid={Boolean(mostrarError('asunto'))} aria-required="true">
                                            <option value="" disabled>Selecciona un asunto...</option>
                                            <option value="consulta">Consulta General</option>
                                            <option value="pedido">Problema con mi pedido</option>
                                            <option value="reclamo">Reclamo</option>
                                            <option value="felicitacion">Felicitación</option>
                                        </Form.Select>
                                        <Form.Control.Feedback type="invalid" className="mensaje-error-input"><strong>{mostrarError('asunto')}</strong></Form.Control.Feedback>
                                    </Form.Group>

                                    <Form.Group className="form-grupo" controlId="comentario-contacto">
                                        <Form.Label>Mensaje <span className="asterisco">*</span></Form.Label>
                                        <Form.Control as="textarea" name="mensaje" rows={4} value={campos.mensaje} onChange={manejarCambio} onBlur={marcarVisitado} placeholder="Escribe tu mensaje aquí..." isInvalid={Boolean(mostrarError('mensaje'))} aria-invalid={Boolean(mostrarError('mensaje'))} aria-required="true" />
                                        <Form.Control.Feedback type="invalid" className="mensaje-error-input"><strong>{mostrarError('mensaje')}</strong></Form.Control.Feedback>
                                    </Form.Group>

                                    {estadoEnvio === 'error' && (
                                        <p className="mensaje-estado-formulario error activo" role="alert"><strong>Revise los campos marcados antes de enviar.</strong></p>
                                    )}
                                    {estadoEnvio === 'exito' && (
                                        <p className="mensaje-estado-formulario exito activo" role="status">Tu mensaje se registró correctamente en este navegador.</p>
                                    )}

                                    {estadoEnvio === 'errorEnvio' && (
                                        <p className="mensaje-estado-formulario error activo" role="alert">No se pudo enviar el mensaje. Intenta nuevamente.</p>
                                    )}
                                    <Button type="submit" disabled={enviando} className="boton boton-naranja boton-bloque contacto-boton-enviar">ENVIAR MENSAJE</Button>
                                </Form>
                                {codigoCreado && (
                                    <div className="contacto-seguimiento mt-4" role="status">
                                        <h3 className="h5">Código de seguimiento de consulta</h3>
                                        <p>Guarda este código para revisar la respuesta en este navegador. Conserva el código para esta demostración local.</p>
                                        <Form.Control readOnly aria-label="Código privado generado" value={codigoCreado} className="w-100" />
                                    </div>
                                )}
                                {/* Consulta de respuestas sin correo electrónico */}
                                {manejarConsulta && (
                                    <section className="contacto-seguimiento mt-4 pt-4 border-top">
                                        <h3 className="h5 fw-bold">Consulta tu mensaje</h3>
                                        <p>Ingresa el código que recibiste al enviar tu mensaje.</p>
                                        <Form noValidate onSubmit={manejarConsulta}>
                                            <Form.Group controlId="codigo-consulta-contacto" className="mb-3">
                                                <Form.Label>Código privado</Form.Label>
                                                <Form.Control type="text" value={codigoConsulta} onChange={manejarCambioCodigo} placeholder="Ingresa tu código privado" maxLength={20} autoComplete="off" isInvalid={Boolean(errorCodigo)} aria-invalid={Boolean(errorCodigo)} aria-required="true" aria-describedby="error-codigo-contacto" />
                                                <Form.Control.Feedback id="error-codigo-contacto" type="invalid" className="mensaje-error-input"><strong>{errorCodigo}</strong></Form.Control.Feedback>
                                            </Form.Group>
                                            {errorCodigo && (
                                                <p className="mensaje-estado-formulario error activo" role="alert"><strong>Revise los campos marcados antes de continuar.</strong></p>
                                            )}
                                            <Button type="submit" disabled={consultando} className="boton boton-azul boton-bloque">CONSULTAR RESPUESTA</Button>
                                        </Form>
                                        {errorConsulta && <p className="mensaje-estado-formulario error activo" role="alert">{errorConsulta}</p>}
                                        {consulta && (
                                            <div className="mt-3" aria-live="polite">
                                                <p><strong>Estado:</strong> {consulta.estado}</p>
                                                <p><strong>Tu mensaje:</strong> {consulta.mensaje}</p>
                                                {consulta.respuesta && <p className="text-break"><strong>Respuesta:</strong> {consulta.respuesta}</p>}
                                                {!consulta.respuesta && <p>La administración todavía no ha respondido.</p>}
                                            </div>
                                        )}
                                    </section>
                                )}
                            </article>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Banner Sucursal Virtual */}
            <section className="seccion-banner-sucursal">
                <Row className="grilla-banner-sucursal g-0">
                    <Col xs={12} md={6} className="banner-contenido-wrapper">
                        <div className="banner-contenido">
                            <h2 className="fw-bold">Ingresa a la Sucursal Virtual</h2>
                            <p>Crea requerimientos relacionados con servicios, cupones, descuentos o productos de Gas El Volcán.</p>
                            <Link to="/login" className="boton boton-azul boton-redondeado">Sucursal Virtual</Link>
                        </div>
                    </Col>
                    <Col xs={12} md={6} className="banner-imagen">
                        <img src={imagenSucursal} alt="Cliente utilizando la sucursal virtual en su computador" />
                    </Col>
                </Row>
            </section>

            {/* Sección de Preguntas Frecuentes */}
            <section className="seccion-faq" id="faq">
                <Container fluid className="contenedor">
                    <h2 className="fw-bold titulo-centrado">Preguntas Frecuentes</h2>
                    <div className="faq-contenedor mx-auto">
                        <details>
                            <summary><span className="faq-pregunta">¿Cómo se debe instalar un cilindro de 45kg?</span></summary>
                            <p>Gas El Volcán no cuenta con instalación directa de cilindros de 45kg en domicilios. Esto debe ser realizado por instaladores autorizados de la Superintendencia de Electricidad y Combustibles (SEC) para garantizar tu seguridad.</p>
                        </details>

                        <details>
                            <summary><span className="faq-pregunta">¿Qué debo hacer si el distribuidor me entrega mal el vuelto?</span></summary>
                            <p>Si ocurre un problema con tu vuelto al momento de recibir un pedido de Gas El Volcán, comunícate de inmediato al 800 50 9000 indicando tu número de pedido y los datos del repartidor para gestionar la solución a la brevedad.</p>
                        </details>

                        <details>
                            <summary><span className="faq-pregunta">¿Qué debo hacer si no se aplica mi descuento?</span></summary>
                            <p>Verifica que tu compra cumpla con las condiciones de la promoción de Gas El Volcán. Si el error persiste en la plataforma, no finalices el pedido y contáctanos a nuestro teléfono de atención al cliente para validar tu rebaja.</p>
                        </details>

                        <details>
                            <summary><span className="faq-pregunta">¿Qué debo hacer si el repartidor no llega a la hora indicada?</span></summary>
                            <p>Puedes rastrear el estado de tu pedido directamente en nuestra Sucursal Virtual. Si hay un retraso inusual, nuestra central telefónica te ayudará a contactar al camión de Gas El Volcán asignado a tu ruta.</p>
                        </details>

                        <details>
                            <summary><span className="faq-pregunta">¿Cómo puedo saber el precio del cilindro en mi comuna?</span></summary>
                            <p>Al navegar por la sección de "Productos" en el sitio web de Gas El Volcán, puedes seleccionar tu comuna. El sistema actualizará automáticamente los valores según tu ubicación en la Región de Ñuble y alrededores.</p>
                        </details>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default ContactoContenido
