-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- =======================================================

-- REGION DE ELIMINACION DE BASES DE DATOS

DROP DATABASE IF EXISTS volcan_acceso;
DROP DATABASE IF EXISTS volcan_usuario;
DROP DATABASE IF EXISTS volcan_catalogo;
DROP DATABASE IF EXISTS volcan_venta;
DROP DATABASE IF EXISTS volcan_pago;
DROP DATABASE IF EXISTS volcan_logistica;
DROP DATABASE IF EXISTS volcan_contenido;
DROP DATABASE IF EXISTS volcan_contacto;

-- REGION DE CREACION DE BASES DE DATOS

CREATE DATABASE IF NOT EXISTS volcan_acceso COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_usuario COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_catalogo COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_venta COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_pago COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_logistica COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_contenido COLLATE utf8mb4_0900_ai_ci;
CREATE DATABASE IF NOT EXISTS volcan_contacto COLLATE utf8mb4_0900_ai_ci;

-- REGION DE CREACION Y CONFIGURACION DE USUARIO

CREATE USER IF NOT EXISTS 'adm_volcan'@'localhost'
IDENTIFIED BY 'Duoc#semestre02';

ALTER USER 'adm_volcan'@'localhost'
IDENTIFIED WITH caching_sha2_password
BY 'Duoc#semestre02';

-- REGION DE ASIGNACION DE PERMISOS

GRANT ALL PRIVILEGES ON volcan_acceso.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_usuario.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_catalogo.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_venta.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_pago.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_logistica.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_contenido.* TO 'adm_volcan'@'localhost';
GRANT ALL PRIVILEGES ON volcan_contacto.* TO 'adm_volcan'@'localhost';

FLUSH PRIVILEGES;

-- REGION DE COMPROBACION DE PERMISOS

SHOW GRANTS FOR 'adm_volcan'@'localhost';