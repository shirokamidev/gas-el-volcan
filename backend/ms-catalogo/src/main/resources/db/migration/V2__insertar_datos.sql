-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-catalogo
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO categoria (id_categoria, nombre_categoria) VALUES (1, 'Cilindros de Gas');
INSERT INTO categoria (id_categoria, nombre_categoria) VALUES (2, 'Reguladores');
INSERT INTO categoria (id_categoria, nombre_categoria) VALUES (3, 'Mangueras y Conexiones');
INSERT INTO categoria (id_categoria, nombre_categoria) VALUES (4, 'Accesorios');

INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (1, 'CL001', 'Cilindro GLP 5 kg', 1, 'Cilindro de gas licuado de petróleo 5 kg. Para uso residencial (cocina, calefacción pequeña).', 6500, 6000, 80, 18, '/images/productos/cilindros/cilindro-5kg.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (2, 'CL002', 'Cilindro GLP 11 kg', 1, 'Cilindro estándar doméstico. El más utilizado en hogares chilenos. Compatible con reguladores estándar.', 12000, 11000, 200, 35, '/images/productos/cilindros/cilindro-11kg.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (3, 'CL003', 'Cilindro GLP 15 kg', 1, 'Cilindro de mayor capacidad para hogares de alto consumo o locales pequeños.', 16000, 14500, 90, 20, '/images/productos/cilindros/cilindro-15kg.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (4, 'CL004', 'Cilindro GLP 45 kg', 1, 'Cilindro industrial. Uso comercial: restaurantes, talleres, calefacción de locales.', 45000, 40000, 30, 12, '/images/productos/cilindros/cilindro-45kg.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (5, 'RG001', 'Regulador doméstico estándar', 2, 'Regulador de 1 etapa para cilindros 5, 11 y 15 kg. Presión de salida 28 mbar.', 8990, 8200, 45, 10, '/images/productos/reguladores/regulador-estandar.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (6, 'RG002', 'Regulador de alta presión', 2, 'Regulador para cocinas industriales o equipos de mayor consumo. Presión regulable.', 18990, 17000, 12, 15, '/images/productos/reguladores/regulador-alta-presion.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (7, 'RG003', 'Regulador dual (2 salidas)', 2, 'Permite conectar dos artefactos simultáneamente al mismo cilindro.', 14990, 13500, 18, 20, '/images/productos/reguladores/regulador-dual.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (8, 'MG001', 'Manguera gas 1.5 m', 3, 'Manguera flexible homologada. Diámetro interior 9mm. Compatible con reguladores estándar.', 3990, 3500, 80, 18, '/images/productos/mangueras/manguera-1-5m.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (9, 'MG002', 'Manguera gas 3 m', 3, 'Manguera larga para instalaciones donde el artefacto está alejado del cilindro.', 6990, 6200, 50, 12, '/images/productos/mangueras/manguera-3m.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (10, 'MG003', 'Abrazadera metálica', 3, 'Abrazadera de acero para asegurar la conexión manguera-regulador y manguera-artefacto.', 990, 800, 200, 30, '/images/productos/mangueras/abrazadera.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (11, 'MG004', 'Kit conexión completo (regulador + manguera 1.5m + abrazaderas)', 3, 'Todo lo necesario para instalar un cilindro nuevo.', 12990, 11500, 25, 12, '/images/productos/mangueras/kit-conexion.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (12, 'AC001', 'Carro porta cilindro 11/15 kg', 4, 'Carro metálico con ruedas para transportar cilindros dentro del hogar con seguridad.', 12990, 11000, 20, 20, '/images/productos/accesorios/carro-cilindro.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (13, 'AC002', 'Tapa protectora para válvula', 4, 'Tapa de plástico ABS para proteger la válvula del cilindro durante el transporte.', 1490, 1200, 60, 15, '/images/productos/accesorios/tapa-valvula.svg');
INSERT INTO producto (id_producto, codigo_producto, nombre_producto, id_categoria, descripcion_producto, precio_residencial, precio_comercial, stock, stock_critico, imagen_producto) VALUES (14, 'AC003', 'Detector de gas a batería', 4, 'Sensor electroquímico. Alarma sonora y visual ante fuga de gas GLP o metano.', 19990, 17000, 8, 10, '/images/productos/accesorios/detector-gas.svg');

INSERT INTO oferta (id_producto, porcentaje_descuento) VALUES (2, 10);
INSERT INTO oferta (id_producto, porcentaje_descuento) VALUES (3, 15);
INSERT INTO oferta (id_producto, porcentaje_descuento) VALUES (5, 20);
INSERT INTO oferta (id_producto, porcentaje_descuento) VALUES (11, 12);
