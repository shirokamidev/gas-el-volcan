-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-logistica
-- =======================================================

-- =======================================================
-- REGION DE CREACION DE OBJETOS (TABLAS)
-- =======================================================

CREATE TABLE region (
    id_region INT NOT NULL,
    nombre_region VARCHAR(100) NOT NULL,
    CONSTRAINT region_PK PRIMARY KEY (id_region),
    CONSTRAINT nombre_region_UN UNIQUE (nombre_region)
);

CREATE TABLE zona_despacho (
    id_zona_despacho INT NOT NULL AUTO_INCREMENT,
    nombre_zona_despacho VARCHAR(100) NOT NULL,
    descripcion_zona_despacho VARCHAR(200) NOT NULL,
    horas_minimas INT,
    horas_maximas INT,
    latitud DOUBLE NOT NULL,
    longitud DOUBLE NOT NULL,
    zoom INT NOT NULL,
    id_region INT NOT NULL,
    CONSTRAINT zona_despacho_PK PRIMARY KEY (id_zona_despacho),
    CONSTRAINT horas_estimadas_CHK CHECK ((horas_minimas IS NULL AND horas_maximas IS NULL) OR (horas_minimas IS NOT NULL AND horas_maximas IS NOT NULL AND horas_minimas > 0 AND horas_maximas >= horas_minimas))
);

CREATE TABLE horario_zona_despacho (
    id_horario_zona_despacho INT NOT NULL AUTO_INCREMENT,
    id_zona_despacho INT NOT NULL,
    dia_semana INT NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_termino TIME NOT NULL,
    CONSTRAINT horario_zona_despacho_PK PRIMARY KEY (id_horario_zona_despacho),
    CONSTRAINT zona_despacho_dia_semana_hora_inicio_UN UNIQUE (id_zona_despacho, dia_semana, hora_inicio),
    CONSTRAINT dia_semana_CHK CHECK (dia_semana BETWEEN 1 AND 7),
    CONSTRAINT hora_inicio_hora_termino_CHK CHECK (hora_inicio < hora_termino)
);

CREATE TABLE comuna (
    id_comuna INT NOT NULL,
    nombre_comuna VARCHAR(100) NOT NULL,
    latitud DOUBLE NOT NULL,
    longitud DOUBLE NOT NULL,
    id_zona_despacho INT NOT NULL,
    CONSTRAINT comuna_PK PRIMARY KEY (id_comuna),
    CONSTRAINT nombre_comuna_UN UNIQUE (nombre_comuna)
);

CREATE TABLE sucursal (
    id_sucursal INT NOT NULL AUTO_INCREMENT,
    nombre_sucursal VARCHAR(100) NOT NULL,
    id_comuna INT NOT NULL,
    id_zona_despacho INT NOT NULL,
    referencia_sucursal VARCHAR(200) NOT NULL,
    latitud DOUBLE NOT NULL,
    longitud DOUBLE NOT NULL,
    CONSTRAINT sucursal_PK PRIMARY KEY (id_sucursal)
);

-- =======================================================
-- REGION DE CREACION DE LLAVES FORANEAS
-- =======================================================

ALTER TABLE zona_despacho
    ADD CONSTRAINT zona_despacho_region_FK FOREIGN KEY (id_region)
    REFERENCES region (id_region);

ALTER TABLE comuna
    ADD CONSTRAINT comuna_zona_despacho_FK FOREIGN KEY (id_zona_despacho)
    REFERENCES zona_despacho (id_zona_despacho);

ALTER TABLE sucursal
    ADD CONSTRAINT sucursal_comuna_FK FOREIGN KEY (id_comuna)
    REFERENCES comuna (id_comuna);

ALTER TABLE sucursal
    ADD CONSTRAINT sucursal_zona_despacho_FK FOREIGN KEY (id_zona_despacho)
    REFERENCES zona_despacho (id_zona_despacho);

ALTER TABLE horario_zona_despacho
    ADD CONSTRAINT horario_zona_despacho_zona_despacho_FK FOREIGN KEY (id_zona_despacho)
    REFERENCES zona_despacho (id_zona_despacho);
