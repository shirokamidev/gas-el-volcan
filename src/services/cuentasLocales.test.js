import { describe, expect, it } from 'vitest'
import { prepararRegistroLocal, verificarIngresoLocal } from './cuentasLocales'

const usuario = {
    id: 7, rut: '123456785', nombre: 'Elena', apellidoPaterno: 'Rojas',
    apellidoMaterno: '', correo: 'elena.rojas@gmail.com', telefono: '912345678',
    region: 'nuble', comuna: 'chillan', direccion: 'Los Puelches 123',
    rol: 'cliente', password: 'clave123'
}
const formulario = {
    rutRegistro: '19011022K', nombreRegistro: 'Camila', apellidoPaternoRegistro: 'Soto',
    apellidoMaternoRegistro: '', correoRegistro: 'camila.soto@gmail.com', telefonoRegistro: '',
    regionRegistro: 'nuble', comunaRegistro: 'chillan', calleRegistro: 'Los Alerces 100',
    passwordRegistro: 'clave123'
}

describe('Registro e ingreso de cuentas', () => {
    // Correcta: Las claves incorrectas nunca deben producir una sesión autorizada
    it('Correcta: Rechaza una contraseña incorrecta y registra usuarios distintos', () => {
        expect(verificarIngresoLocal('elena.rojas@gmail.com', 'equivocada', [usuario]).exito).toBe(false)
        const registro = prepararRegistroLocal(formulario, [usuario])
        expect(registro.exito).toBe(true)
        expect(registro.cuenta.id).toBe(8)
        expect(registro.cuenta.rol).toBe('cliente')
        expect(prepararRegistroLocal({ ...formulario, correoRegistro: ' ELENA.ROJAS@GMAIL.COM ' }, [usuario]).exito).toBe(false)
        expect(verificarIngresoLocal('sin-cuenta@gmail.com', 'clave123', [usuario]).exito).toBe(false)

        const ingreso = verificarIngresoLocal(' ELENA.ROJAS@GMAIL.COM ', 'clave123', [usuario])
        expect(ingreso.exito).toBe(true)
        expect(ingreso.destino).toBe('/')
        expect(ingreso.usuario).not.toHaveProperty('password')

        // Las credenciales locales de demostración respetan el rol del usuario
        const administrador = { ...usuario, id: 1, rol: 'administrador', correo: 'sebastian.rios@gmail.com' }
        delete administrador.password
        expect(verificarIngresoLocal('admin@duoc.cl', 'admin', [administrador]).destino).toBe('/admin')
        expect(verificarIngresoLocal('admin@duoc.cl', 'otra', [administrador]).exito).toBe(false)
    })

    // Incorrecta: El mismo documento con puntos y guion no constituye una segunda identidad
    // Prueba corregida: Normalizar el RUT y comprobar su dígito verificador antes de asociar cuentas y pedidos
    it('Incorrecta: Rechaza un RUT duplicado aunque esté guardado con puntuación', () => {
        const existente = { ...usuario, rut: '19.011.022-K' }
        expect(prepararRegistroLocal(formulario, [existente]).exito).toBe(false)
    })
})
