-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-contacto
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO contacto (id_contacto, nombre_contacto, correo_contacto, telefono_contacto, asunto_contacto, mensaje_contacto, codigo_seguimiento, fecha_contacto) VALUES (1, 'Camila Soto Miranda', 'csoto.miranda@gmail.com', '971283940', 'consulta', 'Hola, ¿realizan despachos de cilindros de 11 kg los sábados en Chillán?', '7K9M2X4R8T6D3F5H2Q9W', '2026-10-17 10:00:00');

INSERT INTO respuesta_contacto (id_respuesta_contacto, id_contacto, id_administrador, mensaje_respuesta, fecha_respuesta) VALUES (1, 1, 1, 'Hola, Camila. Puedes consultar los horarios y puntos de atención en la sección de sucursales de nuestra tienda.', '2026-10-17 11:00:00');
