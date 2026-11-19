-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-pago
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE metodo_pago (
    id_metodo_pago INT NOT NULL AUTO_INCREMENT,
    nombre_metodo_pago VARCHAR(50) NOT NULL,
    CONSTRAINT metodo_pago_PK PRIMARY KEY (id_metodo_pago),
    CONSTRAINT nombre_metodo_pago_UN UNIQUE (nombre_metodo_pago)
);

CREATE TABLE pago (
    id_pago INT NOT NULL AUTO_INCREMENT,
    id_pedido INT NOT NULL,
    id_metodo_pago INT NOT NULL,
    monto_pago DECIMAL(12, 0) NOT NULL,
    estado_pago VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    fecha_actualizacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT pago_PK PRIMARY KEY (id_pago),
    CONSTRAINT id_pedido_UN UNIQUE (id_pedido),
    CONSTRAINT monto_pago_CHK CHECK (monto_pago >= 0),
    CONSTRAINT estado_pago_CHK CHECK (estado_pago IN ('PENDIENTE', 'REGISTRADO', 'ANULADO'))
);

CREATE TABLE comprobante_pago (
    id_comprobante_pago INT NOT NULL AUTO_INCREMENT,
    id_pago INT NOT NULL,
    numero_comprobante_pago VARCHAR(40) NOT NULL,
    fecha_creacion DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    CONSTRAINT comprobante_pago_PK PRIMARY KEY (id_comprobante_pago),
    CONSTRAINT id_pago_UN UNIQUE (id_pago),
    CONSTRAINT numero_comprobante_pago_UN UNIQUE (numero_comprobante_pago)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE pago
    ADD CONSTRAINT pago_metodo_pago_FK FOREIGN KEY (id_metodo_pago)
    REFERENCES metodo_pago (id_metodo_pago);

ALTER TABLE comprobante_pago
    ADD CONSTRAINT comprobante_pago_pago_FK FOREIGN KEY (id_pago)
    REFERENCES pago (id_pago);
