-- =======================================================
-- PROYECTO: GAS EL VOLCÁN
-- MICROSERVICIO: ms-contenido
-- =======================================================

-- =======================================================
-- REGION DE INSERCION DE DATOS
-- =======================================================

INSERT INTO categoria_blog (id_categoria_blog, nombre_categoria) VALUES (1, 'Nuestro Negocio');
INSERT INTO categoria_blog (id_categoria_blog, nombre_categoria) VALUES (2, 'Comunidad');

INSERT INTO blog (id_blog, id_categoria_blog, titulo_blog, resumen_blog, fecha_publicacion, imagen_blog) VALUES (1, 1, 'Consejos para el subsidio de gas y ahorro en el hogar', 'El invierno se acerca y en Gas El Volcán queremos que tu hogar se mantenga cálido sin que tu bolsillo sufra. Conoce nuestros convenios, descuentos y consejos para ahorrar gas en la Región de Ñuble.', '2026-08-10', '/images/blogs/noticia-subsidio.jpg');
INSERT INTO blog (id_blog, id_categoria_blog, titulo_blog, resumen_blog, fecha_publicacion, imagen_blog) VALUES (2, 2, '¿Cómo detectar fugas de gas a tiempo? 3 pasos clave', 'La prevención es vital en tu hogar. Aprende el método de la espuma para válvulas, cómo identificar olores sospechosos y qué protocolos seguir ante una emergencia con tu cilindro.', '2026-09-02', '/images/blogs/seguridad-fugas.png');

INSERT INTO tipo_bloque (id_tipo_bloque, nombre_tipo_bloque) VALUES (1, 'Párrafo');
INSERT INTO tipo_bloque (id_tipo_bloque, nombre_tipo_bloque) VALUES (2, 'Subtítulo');
INSERT INTO tipo_bloque (id_tipo_bloque, nombre_tipo_bloque) VALUES (3, 'Inicio de lista');
INSERT INTO tipo_bloque (id_tipo_bloque, nombre_tipo_bloque) VALUES (4, 'Elemento de lista');

INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (1, 1, 1, 1, 'El invierno se acerca y en Gas El Volcán queremos que tu hogar se mantenga cálido sin que tu bolsillo sufra. Por eso, hemos activado nuevos convenios y descuentos exclusivos para la Región de Ñuble.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (2, 1, 2, 1, 'Según el último reporte del Ministerio de Energía, el **84% de las familias de Chile** eligen el gas licuado para su calefacción y cocina debido a su alto poder calorífico y seguridad. Sin embargo, el uso intensivo durante los meses fríos puede elevar el presupuesto del hogar.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (3, 1, 3, 2, 'Aprovecha tu 15% de Descuento');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (4, 1, 4, 1, 'Para aliviar la carga económica, hemos sellado alianzas con las principales tarjetas bancarias y cajas de compensación. Si es tu primera compra a través de nuestra Sucursal Virtual, podrás optar a un **15% de descuento directo** al momento de pagar. Solo debes ingresar tu RUT y el sistema validará automáticamente si aplicas a este y otros subsidios vigentes.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (5, 1, 5, 2, '3 Tips rápidos para hacer rendir tu cilindro');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (6, 1, 6, 1, 'La eficiencia en el consumo de gas no solo cuida tu economía, sino que también contribuye a un mejor uso de la energía. Aquí te dejamos tres consejos fundamentales:');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (7, 1, 7, 3, '**Revisa las llamas de tu cocina:** Si la llama es amarilla o naranja, hay una mala combustión y estás desperdiciando gas. Debe ser siempre azul.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (8, 1, 8, 4, '**Usa tapas en las ollas:** Cocinar con las ollas tapadas retiene el calor y reduce el tiempo de cocción hasta en un 20%.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (9, 1, 9, 4, '**Mantención de estufas:** Limpia los inyectores de tu estufa a gas antes de que comience el invierno para maximizar su eficiencia térmica.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (10, 2, 1, 1, 'La seguridad de tu familia es nuestra principal prioridad. Aunque nuestros cilindros de Gas El Volcán pasan por rigurosas pruebas de hermeticidad antes de llegar a tu casa, es vital saber cómo actuar ante una sospecha de fuga.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (11, 2, 2, 1, 'El gas licuado de petróleo (GLP) en su estado natural no tiene olor. Por ley, se le añade un componente químico llamado **mercaptano**, que le da ese olor fuerte y característico a "huevo podrido" para que cualquier persona pueda detectarlo rápidamente en el aire.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (12, 2, 3, 2, 'El método de la espuma (Agua y Jabón)');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (13, 2, 4, 1, 'Si sientes olor a gas cerca de tu cilindro, el método más seguro y casero para confirmarlo es usar agua con jabón. Haz una mezcla espumosa y aplícala sobre la válvula, el regulador y la manguera. Si ves que se forman burbujas que crecen, has encontrado el punto exacto de la fuga. **Nunca uses fuego (fósforos o encendedores) para buscar una fuga.**');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (14, 2, 5, 2, '¿Qué hacer si detecto una fuga en mi hogar?');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (15, 2, 6, 1, 'Mantener la calma es fundamental. Sigue estos pasos para evitar incidentes mayores y proteger tu hogar y a tus vecinos:');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (16, 2, 7, 3, '**Cierra inmediatamente** el paso de gas desde el regulador del cilindro o la llave de paso principal.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (17, 2, 8, 4, '**Ventila el área:** Abre todas las puertas y ventanas. El GLP es más pesado que el aire y tiende a acumularse en el suelo.');
INSERT INTO bloque_blog (id_bloque_blog, id_blog, orden_bloque, id_tipo_bloque, texto_bloque) VALUES (18, 2, 9, 4, '**Evita chispas:** No enciendas ni apagues luces, ni conectes electrodomésticos, ya que una chispa podría generar combustión. Evacúa el lugar y llama a nuestro número de emergencia **800 50 9111**.');
