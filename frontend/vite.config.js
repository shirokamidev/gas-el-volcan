// Configuración de React y del entorno de pruebas con Vitest
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    server: { proxy: { "/api": "http://127.0.0.1:8080" } },
    preview: { proxy: { "/api": "http://127.0.0.1:8080" } },
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/setupTests.js',
        css: false,
        exclude: ['node_modules/**', 'dist/**'],
        coverage: {
            provider: 'v8',
            all: true,
            include: ['src/**/*.{js,jsx}'],
            exclude: [
                'src/**/*.test.js',
                'src/**/*.test.jsx',
                'src/setupTests.js',
                'src/main.jsx'
            ]
        }
    }
})
