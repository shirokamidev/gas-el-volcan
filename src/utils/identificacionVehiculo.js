// Patentes de ejemplo para identificar vehículos de reparto en el seguimiento.
const patentes = ['LKTR-42', 'PXDR-61', 'BHKS-25', 'PGFN-74', 'KSJR-38', 'LCPT-52',
    'HLBR-16', 'JJVT-83', 'PCLD-29', 'GKSP-57', 'LVKR-64', 'DHPT-35']

export function patenteAsignada(orden) {
    const existente = String(orden.vehiculo || '').trim()
    if (existente && !/^GV-\d{2}$/.test(existente)) return existente
    const identificador = Number(orden.id) || 1
    return patentes[(Math.abs(identificador) - 1) % patentes.length]
}
