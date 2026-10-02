// Pedidos de ejemplo para probar seguimiento sin servicios de despacho reales
const ordenesData = [
    {
        id: 1,
        numero: 'GV-684219-572361',
        fecha: '2026-10-17T11:20:00',
        rut: '22581029K',
        usuarioId: 3,
        cliente: 'Camila Soto',
        correo: 'csoto.miranda@gmail.com',
        telefono: '971283940',
        direccion: 'Los Puelches 123',
        region: 'nuble',
        comuna: 'chillan',
        referencia: 'Casa de fachada clara',
        productos: [
            { id: 2, codigo: 'CL002', nombre: 'Cilindro GLP 11 kg', cantidad: 1, precio: 10800 }
        ],
        subtotal: 10800,
        descuento: 0,
        costoDespacho: 2500,
        total: 13300,
        medioPago: 'Pago al recibir',
        vehiculo: 'LKTR-42',
        estado: 'Pedido recibido',
        etapa: 0
    }
]
export default ordenesData
