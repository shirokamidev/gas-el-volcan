-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-venta
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO estado_pedido (id_estado_pedido, nombre_estado_pedido) VALUES (1, 'Pedido recibido');
INSERT INTO estado_pedido (id_estado_pedido, nombre_estado_pedido) VALUES (2, 'Preparando pedido');
INSERT INTO estado_pedido (id_estado_pedido, nombre_estado_pedido) VALUES (3, 'En camino');
INSERT INTO estado_pedido (id_estado_pedido, nombre_estado_pedido) VALUES (4, 'Entregado');

INSERT INTO pedido (id_pedido, numero_pedido, fecha_pedido, rut_cliente, id_usuario, nombre_cliente, correo_cliente, telefono_cliente, direccion_entrega, id_comuna, referencia_entrega, porcentaje_descuento, costo_despacho, patente_vehiculo, id_estado_pedido) VALUES (1, 'GV-684219-572361', '2026-10-17 11:20:00', '22581029K', 3, 'Camila Soto', 'csoto.miranda@gmail.com', '971283940', 'Los Puelches 123', 1, 'Casa de fachada clara', 0, 2500, 'LKTR-42', 1);

INSERT INTO detalle_pedido (id_pedido, id_producto, codigo_producto, nombre_producto, cantidad, precio_unitario) VALUES (1, 2, 'CL002', 'Cilindro GLP 11 kg', 1, 10800);

-- Carrito de ejemplo para comprobar las relaciones
INSERT INTO carrito (id_carrito, identificador_carrito) VALUES (1, '1cfa429f6e1af27c3d95e4e3a9c014809406fd38f9ad2bfddebdcd736a2210f6');

INSERT INTO detalle_carrito (id_carrito, id_producto, cantidad) VALUES (1, 2, 1);
