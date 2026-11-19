-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-usuario
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE usuario (
    id_usuario INT NOT NULL,
    rut VARCHAR(12) NOT NULL,
    nombre_usuario VARCHAR(80) NOT NULL,
    apellido_paterno VARCHAR(80) NOT NULL,
    apellido_materno VARCHAR(80),
    telefono_usuario VARCHAR(20),
    imagen_usuario VARCHAR(250),
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT usuario_PK PRIMARY KEY (id_usuario),
    CONSTRAINT rut_UN UNIQUE (rut)
);

CREATE TABLE direccion (
    id_usuario INT NOT NULL,
    id_comuna INT,
    direccion_usuario VARCHAR(200),
    referencia_direccion VARCHAR(100),
    CONSTRAINT direccion_PK PRIMARY KEY (id_usuario)
);

CREATE TABLE usuario_preferencia (
    id_usuario INT NOT NULL,
    recibir_novedades BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT usuario_preferencia_PK PRIMARY KEY (id_usuario)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE direccion
    ADD CONSTRAINT direccion_usuario_FK FOREIGN KEY (id_usuario)
    REFERENCES usuario (id_usuario);

ALTER TABLE usuario_preferencia
    ADD CONSTRAINT usuario_preferencia_usuario_FK FOREIGN KEY (id_usuario)
    REFERENCES usuario (id_usuario);
