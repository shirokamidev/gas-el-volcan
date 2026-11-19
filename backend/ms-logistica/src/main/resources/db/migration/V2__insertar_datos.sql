-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-logistica
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO region (id_region, nombre_region) VALUES (1, 'Región de Ñuble');
INSERT INTO region (id_region, nombre_region) VALUES (2, 'Región del Biobío');

INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (1, 'Zona Centro', 'Chillán (sectores centro, norte y sur)', 1, 3, -36.60669, -72.10335, 13, 1);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (2, 'Zona Oriente', 'Chillán (sector oriente), Chillán Viejo', 2, 4, -36.62297, -72.13194, 12, 1);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (3, 'Zona Rural', 'El Carmen, Pinto, San Ignacio', 3, 6, -36.70361, -71.89228, 10, 1);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (4, 'Zona Sur', 'Bulnes, Quillón', 4, 6, -36.74225, -72.29872, 11, 1);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (5, 'Zona Comercial', 'Parques industriales y locales comerciales de Chillán', NULL, NULL, -36.587, -72.095, 13, 1);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (6, 'Zona Concepción', 'Concepción y sectores céntricos', 2, 4, -36.827, -73.05, 13, 2);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (7, 'Zona Talcahuano', 'Talcahuano y sectores portuarios', 2, 5, -36.725, -73.117, 13, 2);
INSERT INTO zona_despacho (id_zona_despacho, nombre_zona_despacho, descripcion_zona_despacho, horas_minimas, horas_maximas, latitud, longitud, zoom, id_region) VALUES (8, 'Zona Los Ángeles', 'Los Ángeles y sectores urbanos cercanos', 2, 5, -37.469, -72.353, 13, 2);

INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (1, 1, 1, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (2, 1, 2, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (3, 1, 3, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (4, 1, 4, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (5, 1, 5, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (6, 1, 6, '08:00:00', '20:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (7, 2, 1, '08:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (8, 2, 2, '08:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (9, 2, 3, '08:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (10, 2, 4, '08:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (11, 2, 5, '08:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (12, 3, 2, '08:00:00', '16:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (13, 3, 4, '08:00:00', '16:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (14, 4, 3, '08:00:00', '16:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (15, 5, 1, '07:00:00', '17:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (16, 5, 2, '07:00:00', '17:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (17, 5, 3, '07:00:00', '17:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (18, 5, 4, '07:00:00', '17:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (19, 5, 5, '07:00:00', '17:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (20, 6, 1, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (21, 6, 2, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (22, 6, 3, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (23, 6, 4, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (24, 6, 5, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (25, 6, 6, '08:00:00', '19:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (26, 7, 1, '09:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (27, 7, 2, '09:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (28, 7, 3, '09:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (29, 7, 4, '09:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (30, 7, 5, '09:00:00', '18:00:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (31, 8, 1, '08:30:00', '18:30:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (32, 8, 2, '08:30:00', '18:30:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (33, 8, 3, '08:30:00', '18:30:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (34, 8, 4, '08:30:00', '18:30:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (35, 8, 5, '08:30:00', '18:30:00');
INSERT INTO horario_zona_despacho (id_horario_zona_despacho, id_zona_despacho, dia_semana, hora_inicio, hora_termino) VALUES (36, 8, 6, '08:30:00', '18:30:00');

INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (1, 'Chillán', -36.6164, -72.105, 1);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (2, 'Chillán Viejo', -36.6334, -72.1303, 2);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (3, 'Bulnes', -36.7442, -72.2985, 4);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (4, 'El Carmen', -36.89786, -72.02462, 3);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (5, 'Pinto', -36.7047, -71.8898, 3);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (6, 'San Ignacio', -36.79982, -72.03035, 3);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (7, 'Quillón', -36.74438, -72.47644, 4);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (8, 'Concepción', -36.8088, -73.0415, 6);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (9, 'Talcahuano', -36.7251, -73.1168, 7);
INSERT INTO comuna (id_comuna, nombre_comuna, latitud, longitud, id_zona_despacho) VALUES (10, 'Los Ángeles', -37.4791, -72.3367, 8);

INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (1, 'Punto Volcán Centro', 1, 1, 'Calle Volcán 125, Chillán', -36.60669, -72.10335);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (2, 'Punto Volcán Oriente', 1, 2, 'Pasaje Cordillera 340, Chillán', -36.612, -72.064);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (3, 'Punto Volcán Chillán Viejo', 2, 2, 'Calle Las Araucarias 215, Chillán Viejo', -36.62297, -72.13194);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (4, 'Punto Volcán Pinto', 5, 3, 'Calle Los Copihues 180, Pinto', -36.70361, -71.89228);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (5, 'Punto Volcán El Carmen', 4, 3, 'Pasaje Las Vertientes 290, El Carmen', -36.89786, -72.02462);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (6, 'Punto Volcán San Ignacio', 6, 3, 'Calle Los Robles 145, San Ignacio', -36.79982, -72.03035);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (7, 'Punto Volcán Bulnes', 3, 4, 'Calle Las Camelias 310, Bulnes', -36.74225, -72.29872);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (8, 'Punto Volcán Quillón', 7, 4, 'Pasaje El Mirador 220, Quillón', -36.74438, -72.47644);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (9, 'Punto Volcán Comercial', 1, 5, 'Calle Los Mañíos 455, Chillán', -36.587, -72.095);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (10, 'Punto Volcán Concepción', 8, 6, 'Calle Los Avellanos 235, Concepción', -36.827, -73.05);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (11, 'Punto Volcán Talcahuano', 9, 7, 'Pasaje El Faro 170, Talcahuano', -36.725, -73.117);
INSERT INTO sucursal (id_sucursal, nombre_sucursal, id_comuna, id_zona_despacho, referencia_sucursal, latitud, longitud) VALUES (12, 'Punto Volcán Los Ángeles', 10, 8, 'Calle Los Maitenes 380, Los Ángeles', -37.469, -72.353);
