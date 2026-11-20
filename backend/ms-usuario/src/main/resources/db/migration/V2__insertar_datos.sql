-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-usuario
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO usuario (id_usuario, rut, nombre_usuario, apellido_paterno, apellido_materno, telefono_usuario, imagen_usuario) VALUES (1, '21849302K', 'Rocío', 'Contreras', 'Águila', '984710293', '/images/perfiles/rocio.jpg');
INSERT INTO usuario (id_usuario, rut, nombre_usuario, apellido_paterno, apellido_materno, telefono_usuario) VALUES (2, '213847192', 'Sebastián', 'Muñoz', 'Castro', '938471029');
INSERT INTO usuario (id_usuario, rut, nombre_usuario, apellido_paterno, apellido_materno, telefono_usuario) VALUES (3, '22581029K', 'Camila', 'Soto', 'Miranda', '971283940');
INSERT INTO usuario (id_usuario, rut, nombre_usuario, apellido_paterno, apellido_materno, telefono_usuario) VALUES (4, '219348103', 'Matías', 'Reyes', 'Vargas', '962837401');

INSERT INTO direccion (id_usuario, id_comuna, direccion_usuario) VALUES (1, 8, 'Caupolicán 450, Depto 3B');
INSERT INTO direccion (id_usuario, id_comuna, direccion_usuario) VALUES (2, 2, 'Av. O''Higgins 890');
INSERT INTO direccion (id_usuario, id_comuna, direccion_usuario) VALUES (3, 1, 'Los Puelches 123');
INSERT INTO direccion (id_usuario, id_comuna, direccion_usuario) VALUES (4, 10, 'Colo Colo 102');

INSERT INTO usuario_preferencia (id_usuario, recibir_novedades) VALUES (1, 0);
INSERT INTO usuario_preferencia (id_usuario, recibir_novedades) VALUES (2, 0);
INSERT INTO usuario_preferencia (id_usuario, recibir_novedades) VALUES (3, 1);
INSERT INTO usuario_preferencia (id_usuario, recibir_novedades) VALUES (4, 1);
