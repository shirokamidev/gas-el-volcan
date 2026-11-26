// Configuración de Vitest y respuestas simuladas para las pruebas de componentes
import '@testing-library/jest-dom/vitest'
import { beforeEach } from 'vitest'
import { establecerDatos as establecerProductos } from './services/productosApi'
import { establecerDatos as establecerUsuarios } from './services/usuariosApi'
import { establecerDatos as establecerOrdenes } from './services/ordenesApi'
import { establecerDatos as establecerCategorias } from './services/categoriasApi'
import { establecerDatos as establecerOfertas } from './services/ofertasApi'
import { establecerDatos as establecerBlogs } from './services/blogsApi'
import { establecerDatos as establecerDetallesBlogs } from './services/detallesBlogsApi'
import { establecerSucursales } from './services/sucursalesApi'
import { establecerVenta, establecerMetodosPago } from './services/ventaApi'

// Estos valores solo se cargan en Vitest. No se importan desde main ni desde la aplicación.
function prepararPruebas() {
    establecerProductos([
        {
            "id": 1,
            "codigo": "CL001",
            "nombre": "Cilindro GLP 5 kg",
            "categoria": "1",
            "descripcion": "Cilindro de gas licuado de petróleo 5 kg. Para uso residencial (cocina, calefacción pequeña).",
            "precioResidencial": 6500,
            "precioComercial": 6000,
            "stock": 80,
            "stockCritico": 18,
            "imagen": "/images/productos/cilindros/cilindro-5kg.svg"
        },
        {
            "id": 2,
            "codigo": "CL002",
            "nombre": "Cilindro GLP 11 kg",
            "categoria": "1",
            "descripcion": "Cilindro estándar doméstico. El más utilizado en hogares chilenos. Compatible con reguladores estándar.",
            "precioResidencial": 12000,
            "precioComercial": 11000,
            "stock": 200,
            "stockCritico": 35,
            "imagen": "/images/productos/cilindros/cilindro-11kg.svg"
        },
        {
            "id": 3,
            "codigo": "CL003",
            "nombre": "Cilindro GLP 15 kg",
            "categoria": "1",
            "descripcion": "Cilindro de mayor capacidad para hogares de alto consumo o locales pequeños.",
            "precioResidencial": 16000,
            "precioComercial": 14500,
            "stock": 90,
            "stockCritico": 20,
            "imagen": "/images/productos/cilindros/cilindro-15kg.svg"
        }
    ])

    establecerUsuarios([
        {
            "id": 1,
            "rut": "21849302K",
            "nombre": "Rocío",
            "apellidoPaterno": "Contreras",
            "apellidoMaterno": "Águila",
            "correo": "roc.contreras@profesor.duoc.cl",
            "telefono": "984710293",
            "region": "Región del Biobío",
            "comuna": "Concepción",
            "direccion": "Caupolicán 450, Depto 3B",
            "rol": "administrador"
        },
        {
            "id": 2,
            "rut": "213847192",
            "nombre": "Sebastián",
            "apellidoPaterno": "Muñoz",
            "apellidoMaterno": "Castro",
            "correo": "seb.munoz@gmail.com",
            "telefono": "938471029",
            "region": "Región de Ñuble",
            "comuna": "Chillán Viejo",
            "direccion": "Av. O'Higgins 890",
            "rol": "vendedor"
        },
        {
            "id": 3,
            "rut": "22581029K",
            "nombre": "Camila",
            "apellidoPaterno": "Soto",
            "apellidoMaterno": "Miranda",
            "correo": "csoto.miranda@gmail.com",
            "telefono": "971283940",
            "region": "Región de Ñuble",
            "comuna": "Chillán",
            "direccion": "Los Puelches 123",
            "rol": "cliente"
        },
        {
            "id": 4,
            "rut": "219348103",
            "nombre": "Matías",
            "apellidoPaterno": "Reyes",
            "apellidoMaterno": "Vargas",
            "correo": "matias.reyes@duoc.cl",
            "telefono": "962837401",
            "region": "Región del Biobío",
            "comuna": "Los Ángeles",
            "direccion": "Colo Colo 102",
            "rol": "cliente"
        }
    ])

    establecerOrdenes([
        {
            "id": 1,
            "numero": "GV-684219-572361",
            "fecha": "2026-10-17T11:20:00",
            "rut": "22581029K",
            "usuarioId": 3,
            "cliente": "Camila Soto",
            "correo": "csoto.miranda@gmail.com",
            "telefono": "971283940",
            "direccion": "Los Puelches 123",
            "region": "Región de Ñuble",
            "comuna": "Chillán",
            "referencia": "Casa de fachada clara",
            "productos": [
                {
                    "id": 2,
                    "codigo": "CL002",
                    "nombre": "Cilindro GLP 11 kg",
                    "cantidad": 1,
                    "precio": 10800
                }
            ],
            "subtotal": 10800,
            "descuento": 0,
            "costoDespacho": 2500,
            "total": 13300,
            "medioPago": "Pago al recibir",
            "vehiculo": "LKTR-42",
            "estado": "Pedido recibido",
            "etapa": 0
        }
    ])

    establecerCategorias([
        {
            "id": 1,
            "valor": "1",
            "label": "Cilindros de Gas"
        },
        {
            "id": 2,
            "valor": "2",
            "label": "Reguladores"
        },
        {
            "id": 3,
            "valor": "3",
            "label": "Mangueras y Conexiones"
        },
        {
            "id": 4,
            "valor": "4",
            "label": "Accesorios"
        }
    ])

    establecerOfertas([
        {
            "productoId": 2,
            "porcentaje": 10
        },
        {
            "productoId": 3,
            "porcentaje": 15
        }
    ])

    establecerBlogs([
        {
            "id": 1,
            "titulo": "Consejos para el subsidio de gas y ahorro en el hogar",
            "resumen": "El invierno se acerca y en Gas El Volcán queremos que tu hogar se mantenga cálido sin que tu bolsillo sufra. Conoce nuestros convenios, descuentos y consejos para ahorrar gas en la Región de Ñuble.",
            "categoria": "1",
            "nombreCategoria": "Nuestro Negocio",
            "fecha": "2026",
            "fechaPublicacion": "10/08/2026",
            "imagen": "/images/blogs/noticia-subsidio.jpg",
            "enlace": "/blogs/1"
        }
    ])

    establecerDetallesBlogs({
        "1": [
            {
                "tipo": "p",
                "texto": "Contenido recibido de la API para la prueba."
            }
        ]
    })

    establecerSucursales({
        "regionesVolcan": [
            {
                "valor": "Región de Ñuble",
                "texto": "Región de Ñuble"
            },
            {
                "valor": "Región del Biobío",
                "texto": "Región del Biobío"
            }
        ],
        "diccionarioComunas": {
            "Región de Ñuble": [
                {
                    "valor": "Chillán",
                    "texto": "Chillán",
                    "posicion": [
                        -36.6164,
                        -72.105
                    ]
                },
                {
                    "valor": "Chillán Viejo",
                    "texto": "Chillán Viejo",
                    "posicion": [
                        -36.6334,
                        -72.1303
                    ]
                }
            ],
            "Región del Biobío": [
                {
                    "valor": "Concepción",
                    "texto": "Concepción",
                    "posicion": [
                        -36.8088,
                        -73.0415
                    ]
                },
                {
                    "valor": "Los Ángeles",
                    "texto": "Los Ángeles",
                    "posicion": [
                        -37.4791,
                        -72.3367
                    ]
                }
            ]
        },
        "zonasVolcan": [
            {
                "id": 1,
                "nombre": "Zona Centro",
                "descripcion": "Chillán (sectores centro, norte y sur)",
                "horario": "Lunes a Sábado | 08:00 a 20:00 hrs.",
                "tiempoEstimado": "1 a 3 horas",
                "posicionReferencia": [
                    -36.60669,
                    -72.10335
                ],
                "zoom": 13,
                "region": "Región de Ñuble"
            },
            {
                "id": 2,
                "nombre": "Zona Oriente",
                "descripcion": "Chillán (sector oriente), Chillán Viejo",
                "horario": "Lunes a Viernes | 08:00 a 18:00 hrs.",
                "tiempoEstimado": "2 a 4 horas",
                "posicionReferencia": [
                    -36.62297,
                    -72.13194
                ],
                "zoom": 12,
                "region": "Región de Ñuble"
            },
            {
                "id": 6,
                "nombre": "Zona Concepción",
                "descripcion": "Concepción y sectores céntricos",
                "horario": "Lunes a Sábado | 08:00 a 19:00 hrs.",
                "tiempoEstimado": "2 a 4 horas",
                "posicionReferencia": [
                    -36.827,
                    -73.05
                ],
                "zoom": 13,
                "region": "Región del Biobío"
            },
            {
                "id": 8,
                "nombre": "Zona Los Ángeles",
                "descripcion": "Los Ángeles y sectores urbanos cercanos",
                "horario": "Lunes a Sábado | 08:30 a 18:30 hrs.",
                "tiempoEstimado": "2 a 5 horas",
                "posicionReferencia": [
                    -37.469,
                    -72.353
                ],
                "zoom": 13,
                "region": "Región del Biobío"
            }
        ],
        "zonaPorComuna": {
            "Chillán": 1,
            "Chillán Viejo": 2,
            "Concepción": 6,
            "Los Ángeles": 8
        },
        "puntosVolcan": [
            {
                "id": 1,
                "nombre": "Punto Volcán Centro",
                "region": "Región de Ñuble",
                "comuna": "Chillán",
                "zonaId": 1,
                "referencia": "Calle Volcán 125, Chillán",
                "posicion": [
                    -36.60669,
                    -72.10335
                ]
            },
            {
                "id": 3,
                "nombre": "Punto Volcán Chillán Viejo",
                "region": "Región de Ñuble",
                "comuna": "Chillán Viejo",
                "zonaId": 2,
                "referencia": "Calle Las Araucarias 215, Chillán Viejo",
                "posicion": [
                    -36.62297,
                    -72.13194
                ]
            },
            {
                "id": 10,
                "nombre": "Punto Volcán Concepción",
                "region": "Región del Biobío",
                "comuna": "Concepción",
                "zonaId": 6,
                "referencia": "Calle Los Avellanos 235, Concepción",
                "posicion": [
                    -36.827,
                    -73.05
                ]
            },
            {
                "id": 12,
                "nombre": "Punto Volcán Los Ángeles",
                "region": "Región del Biobío",
                "comuna": "Los Ángeles",
                "zonaId": 8,
                "referencia": "Calle Los Maitenes 380, Los Ángeles",
                "posicion": [
                    -37.469,
                    -72.353
                ]
            }
        ],
        "centroMapaVolcan": [
            -36.60669,
            -72.10335
        ]
    })

    establecerVenta({
        etapasDespacho: ['Pedido recibido', 'Preparando pedido', 'En camino', 'Entregado'],
        duracionRecorrido: 300000,
        costoDespacho: 2500,
        codigoCupon: 'VOLCAN15',
        porcentajeCupon: 15
    })
    establecerMetodosPago([{ id: 1, nombre: 'Pago al recibir' }, { id: 2, nombre: 'Transferencia bancaria' }])

}

prepararPruebas()
beforeEach(prepararPruebas)
