import usuariosData from '../data/usuariosData'
import { normalizarRut } from '../utils/validacionesPedidos'

// Credenciales de prueba
const clavesIniciales = {
    administrador: 'admin',
    vendedor: 'demo1234',
    cliente: 'demo1234'
}

export function buscarCuentaLocal(correo, usuarios) {
    const buscado = String(correo || '').trim().toLowerCase()
    if (buscado === 'admin@duoc.cl') {
        const admin = usuarios.find(item => item.rol === 'administrador')
        if (admin) return admin
    }
    return usuarios.find(item => item.correo.toLowerCase() === buscado)
}

export function prepararRegistroLocal(datos, usuarios) {
    const correo = datos.correoRegistro.trim().toLowerCase()
    const rut = datos.rutRegistro.trim().toUpperCase()
    const duplicado = usuarios.some(item => item.correo.toLowerCase() === correo || normalizarRut(item.rut) === normalizarRut(rut))
    if (duplicado) return { exito: false, mensaje: 'Ya existe una cuenta registrada con este RUT o correo.' }
    const id = Math.max(0, ...usuarios.map(item => item.id)) + 1
    const cuenta = {
        id,
        rut,
        nombre: datos.nombreRegistro.trim(),
        apellidoPaterno: datos.apellidoPaternoRegistro.trim(),
        apellidoMaterno: datos.apellidoMaternoRegistro.trim(),
        correo,
        telefono: datos.telefonoRegistro.trim(),
        region: datos.regionRegistro,
        comuna: datos.comunaRegistro,
        direccion: datos.calleRegistro.trim(),
        rol: 'cliente',
        password: datos.passwordRegistro
    }
    return { exito: true, cuenta }
}

export function verificarIngresoLocal(correo, clave, usuarios) {
    const cuenta = buscarCuentaLocal(correo, usuarios)
    if (!cuenta) return { exito: false, mensaje: 'Correo o contraseña incorrectos.' }
    let passwordValida = false
    if ('password' in cuenta) {
        passwordValida = cuenta.password === clave
    } else {
        passwordValida = clavesIniciales[cuenta.rol] === clave
    }
    if (!passwordValida) return { exito: false, mensaje: 'Correo o contraseña incorrectos.' }
    const { password, ...usuario } = cuenta
    void password
    let destino = '/'
    if (usuario.rol === 'administrador') destino = '/admin'
    return { exito: true, usuario, destino, mensaje: 'Inicio de sesión realizado correctamente.' }
}
