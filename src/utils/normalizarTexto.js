// Prepara las palabras de búsqueda sin distinguir mayúsculas ni tildes
export const normalizarTexto = (texto) => String(texto || '')
    .replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
