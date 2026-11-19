-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-venta
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE estado_pedido (
    id_estado_pedido INT NOT NULL,
    nombre_estado_pedido VARCHAR(50) NOT NULL,
    CONSTRAINT estado_pedido_PK PRIMARY KEY (id_estado_pedido),
    CONSTRAINT nombre_estado_pedido_UN UNIQUE (nombre_estado_pedido)
);

CREATE TABLE pedido (
    id_pedido INT NOT NULL AUTO_INCREMENT,
    numero_pedido VARCHAR(25) NOT NULL,
    fecha_pedido DATETIME NOT NULL,
    rut_cliente VARCHAR(12) NOT NULL,
    id_usuario INT NOT NULL,
    nombre_cliente VARCHAR(160) NOT NULL,
    correo_cliente VARCHAR(254) NOT NULL,
    telefono_cliente VARCHAR(20) NOT NULL,
    direccion_entrega VARCHAR(200) NOT NULL,
    id_comuna INT NOT NULL,
    referencia_entrega VARCHAR(100),
    porcentaje_descuento INT NOT NULL,
    costo_despacho INT NOT NULL,
    patente_vehiculo VARCHAR(15),
    id_estado_pedido INT NOT NULL,
    inicio_recorrido BIGINT,
    fecha_entrega DATETIME,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT pedido_PK PRIMARY KEY (id_pedido),
    CONSTRAINT numero_pedido_UN UNIQUE (numero_pedido),
    CONSTRAINT porcentaje_descuento_CHK CHECK (porcentaje_descuento IN (0, 15))
);

CREATE TABLE detalle_pedido (
    id_detalle_pedido INT NOT NULL AUTO_INCREMENT,
    id_pedido INT NOT NULL,
    id_producto INT NOT NULL,
    codigo_producto VARCHAR(40) NOT NULL,
    nombre_producto VARCHAR(160) NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario INT NOT NULL,
    CONSTRAINT detalle_pedido_PK PRIMARY KEY (id_detalle_pedido),
    CONSTRAINT detalle_pedido_cantidad_precio_unitario_CHK CHECK (cantidad > 0 AND precio_unitario >= 0),
    CONSTRAINT id_pedido_id_producto_UN UNIQUE (id_pedido, id_producto)
);

CREATE TABLE carrito (
    id_carrito INT NOT NULL AUTO_INCREMENT,
    identificador_carrito VARCHAR(64) NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT carrito_PK PRIMARY KEY (id_carrito),
    CONSTRAINT identificador_carrito_UN UNIQUE (identificador_carrito)
);

CREATE TABLE detalle_carrito (
    id_detalle_carrito INT NOT NULL AUTO_INCREMENT,
    id_carrito INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    CONSTRAINT detalle_carrito_PK PRIMARY KEY (id_detalle_carrito),
    CONSTRAINT id_carrito_id_producto_UN UNIQUE (id_carrito, id_producto),
    CONSTRAINT detalle_carrito_cantidad_CHK CHECK (cantidad > 0)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE pedido
    ADD CONSTRAINT pedido_estado_pedido_FK FOREIGN KEY (id_estado_pedido)
    REFERENCES estado_pedido (id_estado_pedido);

ALTER TABLE detalle_pedido
    ADD CONSTRAINT detalle_pedido_pedido_FK FOREIGN KEY (id_pedido)
    REFERENCES pedido (id_pedido);

ALTER TABLE detalle_carrito
    ADD CONSTRAINT detalle_carrito_carrito_FK FOREIGN KEY (id_carrito)
    REFERENCES carrito (id_carrito);
