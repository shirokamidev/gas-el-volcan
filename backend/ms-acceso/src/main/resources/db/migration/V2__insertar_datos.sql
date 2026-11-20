-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-acceso
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO rol (id_rol, nombre_rol) VALUES (1, 'administrador');
INSERT INTO rol (id_rol, nombre_rol) VALUES (2, 'vendedor');
INSERT INTO rol (id_rol, nombre_rol) VALUES (3, 'cliente');

INSERT INTO cuenta (id_cuenta, correo_cuenta, id_rol, password_hash) VALUES (1, 'roc.contreras@profesor.duoc.cl', 1, '$2a$12$wcdR4nADcqMe1ru/O7pZuORkZUDfLL2QW5Gkz/Uq3rXZAiE2RZxy.');
INSERT INTO cuenta (id_cuenta, correo_cuenta, id_rol, password_hash) VALUES (2, 'seb.munoz@gmail.com', 2, '$2a$12$5Vt1XI7xx2p/oeJUfdLQUeidY4HZnw84fx7IhB58oeqS8.rmAfqcW');
INSERT INTO cuenta (id_cuenta, correo_cuenta, id_rol, password_hash) VALUES (3, 'csoto.miranda@gmail.com', 3, '$2a$12$93vRczMlrmcYsI94pn7RUuqTIaYCzQgGvydTXCeIqTjG3aChnrVsm');
INSERT INTO cuenta (id_cuenta, correo_cuenta, id_rol, password_hash) VALUES (4, 'matias.reyes@duoc.cl', 3, '$2a$12$ZjWBLnDHzKak.dre8Rp5auqVSrsnW1XVWVlEg7DDAI7TcKEI97JFq');
