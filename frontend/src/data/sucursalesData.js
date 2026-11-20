// Diccionario geográfico utilizado por el buscador de sucursales
export const regionesVolcan = [
    { valor: 'nuble', texto: 'Región de Ñuble' },
    { valor: 'biobio', texto: 'Región del Biobío' }
]

// Listado de comunas disponibles para filtrar por región
export const diccionarioComunas = {
    nuble: [
        { valor: 'chillan', texto: 'Chillán' },
        { valor: 'chillan-viejo', texto: 'Chillán Viejo' },
        { valor: 'bulnes', texto: 'Bulnes' },
        { valor: 'el-carmen', texto: 'El Carmen' },
        { valor: 'pinto', texto: 'Pinto' },
        { valor: 'san-ignacio', texto: 'San Ignacio' },
        { valor: 'quillon', texto: 'Quillón' }
    ],
    biobio: [
        { valor: 'concepcion', texto: 'Concepción' },
        { valor: 'talcahuano', texto: 'Talcahuano' },
        { valor: 'los-angeles', texto: 'Los Ángeles' }
    ]
}

// Información de las zonas y sus condiciones de despacho
export const zonasVolcan = [
    {
        id: 1,
        nombre: 'Zona Centro',
        descripcion: 'Chillán (sectores centro, norte y sur)',
        horario: 'Lunes a Sábado | 08:00 a 20:00 hrs.',
        tiempoEstimado: '1 a 3 horas',
        posicionReferencia: [-36.60669, -72.10335],
        zoom: 13,
        region: 'nuble'
    },
    {
        id: 2,
        nombre: 'Zona Oriente',
        descripcion: 'Chillán (sector oriente), Chillán Viejo',
        horario: 'Lunes a Viernes | 08:00 a 18:00 hrs.',
        tiempoEstimado: '2 a 4 horas',
        posicionReferencia: [-36.62297, -72.13194],
        zoom: 12,
        region: 'nuble'
    },
    {
        id: 3,
        nombre: 'Zona Rural',
        descripcion: 'El Carmen, Pinto, San Ignacio',
        horario: 'Martes y Jueves | 08:00 a 16:00 hrs.',
        tiempoEstimado: '3 a 6 horas',
        posicionReferencia: [-36.70361, -71.89228],
        zoom: 10,
        region: 'nuble'
    },
    {
        id: 4,
        nombre: 'Zona Sur',
        descripcion: 'Bulnes, Quillón',
        horario: 'Miércoles | 08:00 a 16:00 hrs.',
        tiempoEstimado: '4 a 6 horas',
        posicionReferencia: [-36.74225, -72.29872],
        zoom: 11,
        region: 'nuble'
    },
    {
        id: 5,
        nombre: 'Zona Comercial',
        descripcion: 'Parques industriales y locales comerciales de Chillán',
        horario: 'Lunes a Viernes | 07:00 a 17:00 hrs.',
        tiempoEstimado: 'Según agenda',
        posicionReferencia: [-36.587, -72.095],
        zoom: 13,
        region: 'nuble'
    },
    // Zonas incorporadas para demostrar la búsqueda en la Región del Biobío
    {
        id: 6,
        nombre: 'Zona Concepción',
        descripcion: 'Concepción y sectores céntricos',
        horario: 'Lunes a Sábado | 08:00 a 19:00 hrs.',
        tiempoEstimado: '2 a 4 horas',
        posicionReferencia: [-36.827, -73.05],
        zoom: 13,
        region: 'biobio'
    },
    {
        id: 7,
        nombre: 'Zona Talcahuano',
        descripcion: 'Talcahuano y sectores portuarios',
        horario: 'Lunes a Viernes | 09:00 a 18:00 hrs.',
        tiempoEstimado: '2 a 5 horas',
        posicionReferencia: [-36.725, -73.117],
        zoom: 13,
        region: 'biobio'
    },
    {
        id: 8,
        nombre: 'Zona Los Ángeles',
        descripcion: 'Los Ángeles y sectores urbanos cercanos',
        horario: 'Lunes a Sábado | 08:30 a 18:30 hrs.',
        tiempoEstimado: '2 a 5 horas',
        posicionReferencia: [-37.469, -72.353],
        zoom: 13,
        region: 'biobio'
    }
]

// Asociación de las comunas con las zonas de atención
export const zonaPorComuna = {
    chillan: 1,
    'chillan-viejo': 2,
    bulnes: 4,
    'el-carmen': 3,
    pinto: 3,
    'san-ignacio': 3,
    quillon: 4,
    concepcion: 6,
    talcahuano: 7,
    'los-angeles': 8
}

// Listado de puntos de atención para el directorio de sucursales
// Las direcciones son ficticias para el prototipo y las coordenadas son aproximadas
export const puntosVolcan = [
    {
        id: 1,
        nombre: 'Punto Volcán Centro',
        region: 'nuble',
        comuna: 'chillan',
        zonaId: 1,
        referencia: 'Calle Volcán 125, Chillán',
        posicion: [-36.60669, -72.10335]
    },
    {
        id: 2,
        nombre: 'Punto Volcán Oriente',
        region: 'nuble',
        comuna: 'chillan',
        zonaId: 2,
        referencia: 'Pasaje Cordillera 340, Chillán',
        posicion: [-36.612, -72.064]
    },
    {
        id: 3,
        nombre: 'Punto Volcán Chillán Viejo',
        region: 'nuble',
        comuna: 'chillan-viejo',
        zonaId: 2,
        referencia: 'Calle Las Araucarias 215, Chillán Viejo',
        posicion: [-36.62297, -72.13194]
    },
    {
        id: 4,
        nombre: 'Punto Volcán Pinto',
        region: 'nuble',
        comuna: 'pinto',
        zonaId: 3,
        referencia: 'Calle Los Copihues 180, Pinto',
        posicion: [-36.70361, -71.89228]
    },
    {
        id: 5,
        nombre: 'Punto Volcán El Carmen',
        region: 'nuble',
        comuna: 'el-carmen',
        zonaId: 3,
        referencia: 'Pasaje Las Vertientes 290, El Carmen',
        posicion: [-36.89786, -72.02462]
    },
    {
        id: 6,
        nombre: 'Punto Volcán San Ignacio',
        region: 'nuble',
        comuna: 'san-ignacio',
        zonaId: 3,
        referencia: 'Calle Los Robles 145, San Ignacio',
        posicion: [-36.79982, -72.03035]
    },
    {
        id: 7,
        nombre: 'Punto Volcán Bulnes',
        region: 'nuble',
        comuna: 'bulnes',
        zonaId: 4,
        referencia: 'Calle Las Camelias 310, Bulnes',
        posicion: [-36.74225, -72.29872]
    },
    {
        id: 8,
        nombre: 'Punto Volcán Quillón',
        region: 'nuble',
        comuna: 'quillon',
        zonaId: 4,
        referencia: 'Pasaje El Mirador 220, Quillón',
        posicion: [-36.74438, -72.47644]
    },
    {
        id: 9,
        nombre: 'Punto Volcán Comercial',
        region: 'nuble',
        comuna: 'chillan',
        zonaId: 5,
        referencia: 'Calle Los Mañíos 455, Chillán',
        posicion: [-36.587, -72.095]
    },
    // Puntos de atención incorporados para la Región del Biobío
    {
        id: 10,
        nombre: 'Punto Volcán Concepción',
        region: 'biobio',
        comuna: 'concepcion',
        zonaId: 6,
        referencia: 'Calle Los Avellanos 235, Concepción',
        posicion: [-36.827, -73.05]
    },
    {
        id: 11,
        nombre: 'Punto Volcán Talcahuano',
        region: 'biobio',
        comuna: 'talcahuano',
        zonaId: 7,
        referencia: 'Pasaje El Faro 170, Talcahuano',
        posicion: [-36.725, -73.117]
    },
    {
        id: 12,
        nombre: 'Punto Volcán Los Ángeles',
        region: 'biobio',
        comuna: 'los-angeles',
        zonaId: 8,
        referencia: 'Calle Los Maitenes 380, Los Ángeles',
        posicion: [-37.469, -72.353]
    }
]

// Centro inicial del mapa ubicado en Chillán, Región de Ñuble
export const centroMapaVolcan = [-36.60669, -72.10335]

// Normaliza el texto ingresado para buscar con o sin tildes
const normalizarBusqueda = (texto) => String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

// Prepara la dirección para buscar con o sin el tipo de calle
const normalizarDireccion = (texto) => normalizarBusqueda(texto)
    .replace(/[.,#]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(calle|pasaje|avenida|avda|av|pje)\s+/, '')
    .trim()

// Relaciona una comuna, zona o dirección escrita con su punto de atención
export const resolverBusquedaVolcan = (texto) => {
    const busqueda = normalizarBusqueda(texto)
    if (!busqueda) return null
    const nombresComunas = ['chillan viejo', 'chillan', 'concepcion', 'talcahuano', 'los angeles', 'bulnes', 'pinto']
    const comunasEncontradas = nombresComunas.filter(comuna => new RegExp(`(^|\\s)${comuna}(\\s|$)`).test(busqueda))
    if (comunasEncontradas.length > 1 && !comunasEncontradas.every(comuna => comuna === 'chillan' || comuna === 'chillan viejo')) return null

    // Busca primero las direcciones exactas para evitar confundirlas con una comuna
    const direccionBuscada = normalizarDireccion(texto)
    const puntoPorDireccion = puntosVolcan.find(punto => {
        const [calle, localidad = ''] = punto.referencia.split(',')
        const direccionCompleta = normalizarDireccion(calle)
        const direccionSinNumero = direccionCompleta.replace(/\s+\d+$/, '')
        const comunaDireccion = normalizarDireccion(localidad)

        const formasAceptadas = [
            direccionCompleta,
            `${direccionCompleta} ${comunaDireccion}`.trim(),
            direccionSinNumero,
            `${direccionSinNumero} ${comunaDireccion}`.trim()
        ]

        return formasAceptadas.includes(direccionBuscada)
    })

    if (puntoPorDireccion) {
        return {
            region: puntoPorDireccion.region,
            comuna: puntoPorDireccion.comuna,
            zonaId: puntoPorDireccion.zonaId,
            puntoId: puntoPorDireccion.id
        }
    }

    // Evita asignar un local diferente cuando la numeración no existe
    if (/\d/.test(direccionBuscada)) return null

    const coincidencias = [
        // Búsquedas correspondientes a la Región del Biobío
        { palabras: ['los angeles', 'los-angeles'], region: 'biobio', comuna: 'los-angeles', zonaId: 8, puntoId: 12 },
        { palabras: ['talcahuano'], region: 'biobio', comuna: 'talcahuano', zonaId: 7, puntoId: 11 },
        { palabras: ['concepcion', 'biobio'], region: 'biobio', comuna: 'concepcion', zonaId: 6, puntoId: 10 },

        // Búsquedas correspondientes a la Región de Ñuble
        { palabras: ['chillan viejo', 'chillan-viejo'], region: 'nuble', comuna: 'chillan-viejo', zonaId: 2, puntoId: 3 },
        { palabras: ['el carmen', 'el-carmen'], region: 'nuble', comuna: 'el-carmen', zonaId: 3, puntoId: 5 },
        { palabras: ['san ignacio', 'san-ignacio'], region: 'nuble', comuna: 'san-ignacio', zonaId: 3, puntoId: 6 },
        { palabras: ['quillon'], region: 'nuble', comuna: 'quillon', zonaId: 4, puntoId: 8 },
        { palabras: ['bulnes'], region: 'nuble', comuna: 'bulnes', zonaId: 4, puntoId: 7 },
        { palabras: ['pinto'], region: 'nuble', comuna: 'pinto', zonaId: 3, puntoId: 4 },
        { palabras: ['comercial', 'industrial'], region: 'nuble', comuna: 'chillan', zonaId: 5, puntoId: 9 },
        { palabras: ['oriente'], region: 'nuble', comuna: 'chillan', zonaId: 2, puntoId: 2 },
        { palabras: ['rural'], region: 'nuble', comuna: 'pinto', zonaId: 3, puntoId: 4 },
        { palabras: ['zona sur', 'sur'], region: 'nuble', comuna: 'bulnes', zonaId: 4, puntoId: 7 },
        { palabras: ['chillan', 'centro', 'norte', 'nuble'], region: 'nuble', comuna: 'chillan', zonaId: 1, puntoId: 1 }
    ]

    const coincidencia = coincidencias.find(item =>
        item.palabras.some(palabra => busqueda.includes(palabra))
    )

    return coincidencia || null
}
