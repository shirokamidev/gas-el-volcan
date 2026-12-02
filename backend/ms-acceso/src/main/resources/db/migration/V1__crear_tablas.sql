-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-acceso
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE rol (
    id_rol INT NOT NULL,
    nombre_rol VARCHAR(20) NOT NULL,
    CONSTRAINT rol_PK PRIMARY KEY (id_rol),
    CONSTRAINT nombre_rol_UN UNIQUE (nombre_rol)
);

CREATE TABLE cuenta (
    id_cuenta INT NOT NULL AUTO_INCREMENT,
    correo_cuenta VARCHAR(254) NOT NULL,
    id_rol INT NOT NULL,
    password_hash VARCHAR(200) NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    ultimo_login DATETIME(6),
    fecha_cambio_contrasena DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT cuenta_PK PRIMARY KEY (id_cuenta),
    CONSTRAINT correo_cuenta_UN UNIQUE (correo_cuenta)
);

CREATE TABLE sesion (
    id_cuenta INT NOT NULL,
    identificador_sesion VARCHAR(36) NOT NULL,
    fecha_expiracion DATETIME(6) NOT NULL,
    CONSTRAINT sesion_PK PRIMARY KEY (id_cuenta),
    CONSTRAINT identificador_sesion_UN UNIQUE (identificador_sesion)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE cuenta
    ADD CONSTRAINT cuenta_rol_FK FOREIGN KEY (id_rol)
    REFERENCES rol (id_rol);

ALTER TABLE sesion
    ADD CONSTRAINT sesion_cuenta_FK FOREIGN KEY (id_cuenta)
    REFERENCES cuenta (id_cuenta);
