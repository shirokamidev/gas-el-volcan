import { describe, expect, it } from 'vitest'
import { convertirTextoBlog, alternarNegritaBlog, cambiarFormatoBlog, unirFragmentosBlog, validarEnlaceBlog, limpiarTextoBlog } from './formatoBlog'

describe('Formato del contenido de blogs', () => {
    // Correcta: Identifica las palabras delimitadas por asteriscos
    it('Correcta: Convierte las negritas en fragmentos de presentación', () => {
        const fragmentos = convertirTextoBlog('Revisa las **conexiones** antes de **encender**.')
        expect(fragmentos.map(fragmento => fragmento.texto).join('')).toBe('Revisa las conexiones antes de encender.')
        expect(fragmentos.filter(fragmento => fragmento.negrita)).toEqual([
            { texto: 'conexiones', negrita: true },
            { texto: 'encender', negrita: true }
        ])
    })

    // Incorrecta: Una marca incompleta no debe aplicar formato al resto del texto
    // Prueba corregida: Conserva como texto normal las marcas sin cierre
    it('Incorrecta: No aplica negrita a una marca incompleta', () => {
        const fragmentos = convertirTextoBlog('Revisa **las conexiones')
        expect(fragmentos.map(fragmento => fragmento.texto).join('')).toBe('Revisa **las conexiones')
        expect(fragmentos.some(fragmento => fragmento.negrita)).toBe(false)
    })

    // Correcta: Aplica y retira negrita al texto seleccionado
    it('Correcta: Cambia la negrita sin alterar el contenido', () => {
        const texto = 'Revisa las conexiones de gas.'
        const destacado = alternarNegritaBlog(texto, 11, 21)
        expect(destacado).toBe('Revisa las **conexiones** de gas.')
        expect(alternarNegritaBlog(destacado, 11, 21)).toBe(texto)
    })

    // Incorrecta: No deben guardarse espacios de indentación
    // Prueba corregida: Elimina espacios sobrantes y conserva las palabras
    it('Incorrecta: Limpia la indentación del contenido', () => {
        expect(limpiarTextoBlog('   El invierno   se acerca...  ')).toBe('El invierno se acerca...')
    })

    // Correcta: Combina formatos y conserva el enlace al editar
    it('Correcta: Conserva negrita, cursiva, subrayado, tachado y enlace', () => {
        let contenido = 'Visita la tienda.'
        for (const formato of ['negrita', 'cursiva', 'subrayado', 'tachado']) {
            contenido = cambiarFormatoBlog(contenido, 10, 16, formato)
        }
        contenido = cambiarFormatoBlog(contenido, 10, 16, 'enlace', '/productos')
        const fragmentos = convertirTextoBlog(contenido)
        expect(fragmentos[1]).toMatchObject({ texto: 'tienda', negrita: true, cursiva: true, subrayado: true, tachado: true, enlace: '/productos' })
        expect(unirFragmentosBlog(fragmentos)).toBe(contenido)
        expect(cambiarFormatoBlog(contenido, 10, 16, 'limpiar')).toBe('Visita la tienda.')
    })

    // Incorrecta: Una dirección insegura no debe convertirse en enlace
    // Prueba corregida: Rechaza protocolos y rutas no permitidos
    it('Incorrecta: Rechaza enlaces inseguros', () => {
        for (const enlace of ['javascript:alert(1)', 'data:text/html,prueba', '//ejemplo.cl', '/\\ejemplo.cl']) {
            expect(validarEnlaceBlog(enlace)).toBe(false)
            expect(cambiarFormatoBlog('Tienda', 0, 6, 'enlace', enlace)).toBe('Tienda')
        }
        expect(validarEnlaceBlog('https://ejemplo.cl/productos?tipo=gas')).toBe(true)
        expect(convertirTextoBlog('[Tienda](javascript:alert)').some(fragmento => fragmento.enlace)).toBe(false)
    })

    // Correcta: Conserva los caracteres que forman parte del texto original
    it('Correcta: No interpreta los símbolos literales como marcas', () => {
        const texto = 'Texto con **, _ y [corchetes].'
        const contenido = unirFragmentosBlog([{ texto, negrita: false }])
        expect(convertirTextoBlog(contenido)).toEqual([{ texto, negrita: false }])
    })

})
