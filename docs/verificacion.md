# Comprobación funcional — Gas El Volcán 2.0.0

Ejecutar con datos de demostración y registrar el resultado observado sin utilizar datos personales reales.

| Área | Comprobación | Resultado esperado |
| :--- | :--- | :--- |
| Navegación | Abrir tienda, detalle, ofertas y páginas informativas | Se muestran las vistas correspondientes |
| Responsividad | Probar escritorio, tablet y móvil | Contenido y controles accesibles |
| Catálogo | Buscar, filtrar y abrir un producto | Resultados coherentes con los filtros |
| Carrito | Agregar, modificar cantidades, eliminar y revisar totales | Estado e importes actualizados |
| Cuenta | Probar registro, ingreso, cierre y validaciones | Mensajes coherentes y navegación según rol |
| Compra | Validar checkout y recorrer resultados simulados | Confirmación o rechazo según el caso |
| Administración | Crear, editar y eliminar un producto de prueba | Inventario actualizado y persistente al recargar |
| Usuarios | Probar alta, edición y validaciones | Datos locales y mensajes coherentes |
| Pedidos | Consultar pedidos, detalle y seguimiento | Se visualiza la información de demostración |
| Seguridad de interfaz | Acceder a `/admin` sin sesión o como cliente | Redirección a la ruta correspondiente |

## Verificación técnica

```powershell
npm run lint
npm run test:run
npm run test:coverage -- --coverage.reporter=text --coverage.reporter=html --coverage.reportsDirectory=docs/pruebas
npm run build
```

Registrar el número de pruebas aprobadas o fallidas y los porcentajes del informe generado. No confundir la cobertura de código con la validación integral de todos los escenarios del negocio.

El informe HTML de cobertura se conserva en [docs/pruebas/index.html](pruebas/index.html).
