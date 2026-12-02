# Integración de Gas El Volcán 3.0.0

## Ejecución local

- Abrir el repositorio en Visual Studio Code. Utilizar Java 21 y MySQL 8 (Laragon).
- El SQL de inicialización original está en `backend/CreaBase_Volcan.sql`. Contiene `DROP DATABASE` y una contraseña de demostración. Ejecutarlo únicamente sobre un entorno descartable; no utilizarlo en una base con información que deba conservarse.
- Copiar las configuraciones de `backend/config/vscode/` a `.vscode/` cuando no estén disponibles. Cada lanzamiento usa `backend/.env`, el nombre del módulo Maven y su directorio. Las credenciales locales originales se entregan en el ZIP, no se deben agregar a Git mediante `-f`.
- `DB_HOST=localhost`, `DB_PORT=3306`, `DB_USER=adm_volcan`, `FRONTEND_ORIGIN=http://localhost:5173` y `COOKIE_SECURE=false` son los parámetros locales. La contraseña se mantiene en el `.env` local. En un clon sin el archivo, completar `.env.example` con la clave configurada en MySQL.
- Arrancar Registry (8761), los ocho módulos de negocio (8081–8088) y Gateway (8080). Vite se ejecuta desde `frontend/` con `npm run dev`. La URL local de la API configurada es `http://localhost:8080/api/v1`.

## Contrato REST

Los archivos `backend/ms-gateway/pruebas-*.http` contienen los recorridos del Gateway y los módulos. En los archivos públicos los valores de contraseña se configuran localmente. Los archivos `pruebas-*.local.http` contienen las mismas credenciales de demostración del ZIP original y están excluidos de Git. Los archivos locales se ejecutan con REST Client en VS Code. Mantener las cookies de sesión y utilizar identificadores de las respuestas anteriores.

Para catálogo, crear una categoría de prueba y utilizar el ID numérico devuelto por el POST como texto en el atributo `categoria` de los productos. El backend convierte este atributo a entero y verifica que exista. No enviar el valor descriptivo de la categoría. El archivo de pruebas de catálogo incorpora esta corrección. Eliminar primero el producto de ensayo y después su categoría. La guía AWS describe además pruebas con categoría existente.

| Operación de catálogo | Resultado esperado |
| :--- | :---: |
| Consultar productos | 200 |
| Crear un producto válido con rol permitido | 201 |
| Actualizar un producto existente | 200 |
| Eliminar un producto de ensayo | 204 |
| Consultar un ID inexistente | 404 |
| Crear un producto con datos inválidos | 400 |

## Verificación de persistencia

Con MySQL abierto, ejecutar la consulta siguiente antes y después de una operación de catálogo. El resultado refleja el estado persistido, no solo el estado de React.

```sql
USE volcan_catalogo;

SELECT id_producto, codigo_producto, nombre_producto,
       precio_residencial, precio_comercial, stock
FROM producto
ORDER BY id_producto;
```

## Pruebas automatizadas y documentación histórica

La suite frontend incluye 127 archivos de pruebas. Los datos de prueba se preparan en `frontend/src/setupTests.js`. Los mocks de sesión se actualizan antes de repetir la suscripción y los mocks parciales de almacenamiento conservan las exportaciones originales. Se mantienen las aserciones de las pruebas. Los resultados históricos de la versión 2.0.0 siguen en [pruebas/index.html](pruebas/index.html). La versión 3.0.0 requiere su propia ejecución para obtener cifras de cobertura. No hay clases Java de prueba en el ZIP original.

## Evidencia AWS

Consultar la [guía original](despliegue/guia-despliegue-aws.pdf), [adaptación de rutas](despliegue/adaptacion-rutas-300.md) y [diagrama](diagramas/arquitectura-aws-300.png). En las secciones de pruebas REST y persistencia se documentan los resultados observados en la implementación anterior. La estructura actual se ejecuta localmente y no implica una instancia EC2 disponible de forma permanente.
