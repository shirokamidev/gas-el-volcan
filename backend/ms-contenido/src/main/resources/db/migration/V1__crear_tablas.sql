-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-contenido
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE categoria_blog (
    id_categoria_blog INT NOT NULL AUTO_INCREMENT,
    nombre_categoria VARCHAR(100) NOT NULL,
    CONSTRAINT categoria_blog_PK PRIMARY KEY (id_categoria_blog),
    CONSTRAINT nombre_categoria_UN UNIQUE (nombre_categoria)
);

CREATE TABLE blog (
    id_blog INT NOT NULL AUTO_INCREMENT,
    id_categoria_blog INT NOT NULL,
    titulo_blog VARCHAR(200) NOT NULL,
    resumen_blog VARCHAR(1000) NOT NULL,
    fecha_publicacion DATE NOT NULL,
    imagen_blog VARCHAR(255),
    CONSTRAINT blog_PK PRIMARY KEY (id_blog)
);

CREATE TABLE tipo_bloque (
    id_tipo_bloque INT NOT NULL AUTO_INCREMENT,
    nombre_tipo_bloque VARCHAR(30) NOT NULL,
    CONSTRAINT tipo_bloque_PK PRIMARY KEY (id_tipo_bloque),
    CONSTRAINT nombre_tipo_bloque_UN UNIQUE (nombre_tipo_bloque)
);

CREATE TABLE bloque_blog (
    id_bloque_blog INT NOT NULL AUTO_INCREMENT,
    id_blog INT NOT NULL,
    orden_bloque INT NOT NULL,
    id_tipo_bloque INT NOT NULL,
    texto_bloque TEXT NOT NULL,
    CONSTRAINT bloque_blog_PK PRIMARY KEY (id_bloque_blog),
    CONSTRAINT bloque_blog_orden_bloque_UN UNIQUE (id_blog, orden_bloque),
    CONSTRAINT orden_bloque_CHK CHECK (orden_bloque > 0)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE blog
    ADD CONSTRAINT blog_categoria_blog_FK FOREIGN KEY (id_categoria_blog)
    REFERENCES categoria_blog (id_categoria_blog);

ALTER TABLE bloque_blog
    ADD CONSTRAINT bloque_blog_blog_FK FOREIGN KEY (id_blog)
    REFERENCES blog (id_blog);

ALTER TABLE bloque_blog
    ADD CONSTRAINT bloque_blog_tipo_bloque_FK FOREIGN KEY (id_tipo_bloque)
    REFERENCES tipo_bloque (id_tipo_bloque);
