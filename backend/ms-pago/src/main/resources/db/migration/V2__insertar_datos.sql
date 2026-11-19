-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-pago
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO metodo_pago (id_metodo_pago, nombre_metodo_pago) VALUES (1, 'Pago al recibir');
INSERT INTO metodo_pago (id_metodo_pago, nombre_metodo_pago) VALUES (2, 'Transferencia bancaria');

-- Registro de demostración pendiente de pago.
INSERT INTO pago (id_pago, id_pedido, id_metodo_pago, monto_pago, estado_pago) VALUES (1, 1, 1, 13300, 'PENDIENTE');

-- Comprobante interno de la solicitud de compra.
INSERT INTO comprobante_pago (id_pago, numero_comprobante_pago) VALUES (1, 'GV-684219-572361');
