-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-catalogo
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE categoria (
    id_categoria INT NOT NULL AUTO_INCREMENT,
    nombre_categoria VARCHAR(70) NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT categoria_PK PRIMARY KEY (id_categoria),
    CONSTRAINT nombre_categoria_UN UNIQUE (nombre_categoria)
);

CREATE TABLE producto (
    id_producto INT NOT NULL AUTO_INCREMENT,
    codigo_producto VARCHAR(40) NOT NULL,
    nombre_producto VARCHAR(160) NOT NULL,
    id_categoria INT NOT NULL,
    descripcion_producto VARCHAR(1000) NOT NULL,
    precio_residencial INT NOT NULL,
    precio_comercial INT NOT NULL,
    stock INT NOT NULL,
    stock_critico INT NOT NULL,
    imagen_producto VARCHAR(255) NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT producto_PK PRIMARY KEY (id_producto),
    CONSTRAINT codigo_producto_UN UNIQUE (codigo_producto),
    CONSTRAINT stock_stock_critico_CHK CHECK (stock >= 0 AND stock_critico >= 0),
    CONSTRAINT precio_residencial_precio_comercial_CHK CHECK (precio_residencial > 0 AND precio_comercial > 0)
);

CREATE TABLE oferta (
    id_oferta INT NOT NULL AUTO_INCREMENT,
    id_producto INT NOT NULL,
    porcentaje_descuento INT NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT oferta_PK PRIMARY KEY (id_oferta),
    CONSTRAINT id_producto_UN UNIQUE (id_producto),
    CONSTRAINT porcentaje_descuento_CHK CHECK (porcentaje_descuento BETWEEN 1 AND 100)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE producto
    ADD CONSTRAINT producto_categoria_FK FOREIGN KEY (id_categoria)
    REFERENCES categoria (id_categoria);

ALTER TABLE oferta
    ADD CONSTRAINT oferta_producto_FK FOREIGN KEY (id_producto)
    REFERENCES producto (id_producto);
