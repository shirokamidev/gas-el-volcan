-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-contacto
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE contacto (
    id_contacto INT NOT NULL AUTO_INCREMENT,
    nombre_contacto VARCHAR(120) NOT NULL,
    correo_contacto VARCHAR(254) NOT NULL,
    telefono_contacto VARCHAR(20) NOT NULL,
    asunto_contacto VARCHAR(150) NOT NULL,
    mensaje_contacto VARCHAR(500) NOT NULL,
    codigo_seguimiento VARCHAR(20) NOT NULL,
    fecha_contacto DATETIME(6) NOT NULL,
    CONSTRAINT contacto_PK PRIMARY KEY (id_contacto),
    CONSTRAINT codigo_seguimiento_UN UNIQUE (codigo_seguimiento)
);

CREATE TABLE respuesta_contacto (
    id_respuesta_contacto INT NOT NULL AUTO_INCREMENT,
    id_contacto INT NOT NULL,
    id_administrador INT NOT NULL,
    mensaje_respuesta VARCHAR(2000) NOT NULL,
    fecha_respuesta DATETIME(6) NOT NULL,
    CONSTRAINT respuesta_contacto_PK PRIMARY KEY (id_respuesta_contacto),
    CONSTRAINT id_contacto_UN UNIQUE (id_contacto)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE respuesta_contacto
    ADD CONSTRAINT respuesta_contacto_contacto_FK FOREIGN KEY (id_contacto)
    REFERENCES contacto (id_contacto);
