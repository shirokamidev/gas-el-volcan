# Inventario de pruebas automatizadas — 2.0.0

El repositorio contiene **126 archivos de prueba**. La suite comprende 258 casos. La cobertura y los resultados se obtienen mediante una ejecución real.

| Área | Archivos |
| :--- | ---: |
| `src/Routes.test.jsx` | 1 |
| `src/components` | 61 |
| `src/containers` | 33 |
| `src/context` | 4 |
| `src/data` | 2 |
| `src/hooks` | 2 |
| `src/services` | 7 |
| `src/utils` | 16 |

## Ejecución

```powershell
npm ci
npm run test:run
npm run test:coverage -- --coverage.reporter=text --coverage.reporter=html --coverage.reportsDirectory=docs/pruebas
```

## Informe HTML de cobertura

[Consultar el informe de cobertura](pruebas/index.html). El reporte permite revisar las métricas de instrucciones, ramas, funciones y líneas por módulo. Para abrirlo desde la raíz del repositorio:

```powershell
Start-Process ".\docs\pruebas\index.html"
```

## Archivos por módulo

### Lógica y persistencia

- `src/context/AuthProvider.test.jsx`
- `src/context/CarritoContext.test.jsx`
- `src/context/OrdenesContext.test.jsx`
- `src/context/ProductosContext.test.jsx`
- `src/data/recorridosData.test.js`
- `src/data/sucursalesData.test.js`
- `src/hooks/useCantidadProducto.test.js`
- `src/hooks/useRestablecerScroll.test.jsx`
- `src/services/almacenamientoCarrito.test.js`
- `src/services/almacenamientoDatos.test.js`
- `src/services/almacenamientoOrdenes.test.js`
- `src/services/categoriasLocales.test.js`
- `src/services/contactosLocales.test.js`
- `src/services/cuentasLocales.test.js`
- `src/services/gestionBlogs.test.js`
- `src/utils/calcularRecorrido.test.js`
- `src/utils/disponibilidadProducto.test.js`
- `src/utils/filtrarProductos.test.js`
- `src/utils/formatearPrecio.test.js`
- `src/utils/formatoBlog.test.js`
- `src/utils/normalizarTexto.test.js`
- `src/utils/operacionesCarrito.test.js`
- `src/utils/preciosOfertas.test.js`
- `src/utils/validacionesAdmin.test.js`
- `src/utils/validacionesAutenticacion.test.js`
- `src/utils/validacionesCampos.test.js`
- `src/utils/validacionesCheckout.test.js`
- `src/utils/validacionesContacto.test.js`
- `src/utils/validacionesPedidos.test.js`
- `src/utils/validacionesPersonales.test.js`
- `src/utils/validarCupon.test.js`

### Tienda, cuenta y navegación

- `src/Routes.test.jsx`
- `src/components/atoms/Boton.test.jsx`
- `src/components/atoms/EtiquetaEstado.test.jsx`
- `src/components/atoms/TextoConFormato.test.jsx`
- `src/components/molecules/CampoPassword.test.jsx`
- `src/components/molecules/ControlCantidad.test.jsx`
- `src/components/molecules/FormularioCupon.test.jsx`
- `src/components/molecules/ItemCarrito.test.jsx`
- `src/components/molecules/ResumenPedido.test.jsx`
- `src/components/organisms/BlogListado.test.jsx`
- `src/components/organisms/CarritoContenido.test.jsx`
- `src/components/organisms/CatalogoContenido.test.jsx`
- `src/components/organisms/CheckoutContenido.test.jsx`
- `src/components/organisms/ConfirmacionContenido.test.jsx`
- `src/components/organisms/ContactoContenido.test.jsx`
- `src/components/organisms/CuentaContenido.test.jsx`
- `src/components/organisms/DetalleBlogContenido.test.jsx`
- `src/components/organisms/DetalleOrden.test.jsx`
- `src/components/organisms/DetalleProductoContenido.test.jsx`
- `src/components/organisms/Footer.test.jsx`
- `src/components/organisms/FormularioPerfil.test.jsx`
- `src/components/organisms/FormularioSeguridad.test.jsx`
- `src/components/organisms/LegalesContenido.test.jsx`
- `src/components/organisms/LoginContenido.test.jsx`
- `src/components/organisms/MapaPedido.test.jsx`
- `src/components/organisms/MapaSucursales.test.jsx`
- `src/components/organisms/NavBar.test.jsx`
- `src/components/organisms/NosotrosContenido.test.jsx`
- `src/components/organisms/OfertasContenido.test.jsx`
- `src/components/organisms/RastreoContenido.test.jsx`
- `src/components/organisms/RegistroContenido.test.jsx`
- `src/components/organisms/ResumenCarrito.test.jsx`
- `src/components/organisms/SucursalesContenido.test.jsx`
- `src/components/organisms/TarjetaProducto.test.jsx`
- `src/components/pages/auth/Login.test.jsx`
- `src/components/pages/auth/Registro.test.jsx`
- `src/components/pages/publicas/Home.test.jsx`
- `src/components/pages/publicas/NoEncontrada.test.jsx`
- `src/components/pages/publicas/Sucursales.test.jsx`
- `src/components/pages/tienda/Carrito.test.jsx`
- `src/components/pages/tienda/PagoFallido.test.jsx`
- `src/components/templates/LayoutAutenticacion.test.jsx`
- `src/components/templates/LayoutPublico.test.jsx`
- `src/containers/BlogsContainer.test.jsx`
- `src/containers/CarritoContainer.test.jsx`
- `src/containers/CatalogoContainer.test.jsx`
- `src/containers/CheckoutContainer.test.jsx`
- `src/containers/ContactoContainer.test.jsx`
- `src/containers/ContactoSeguimiento.test.jsx`
- `src/containers/CuentaContainer.test.jsx`
- `src/containers/DetalleBlogContainer.test.jsx`
- `src/containers/DetalleProductoContainer.test.jsx`
- `src/containers/LayoutPublicoContainer.test.jsx`
- `src/containers/LoginContainer.test.jsx`
- `src/containers/MapaSucursalesContainer.test.jsx`
- `src/containers/NavBarContainer.test.jsx`
- `src/containers/NosotrosContainer.test.jsx`
- `src/containers/OfertasContainer.test.jsx`
- `src/containers/PedidoConfirmadoContainer.test.jsx`
- `src/containers/RastreoContainer.test.jsx`
- `src/containers/RegistroContainer.test.jsx`
- `src/containers/SucursalesContainer.test.jsx`
- `src/containers/TarjetaProductoContainer.test.jsx`

### Administración

- `src/components/molecules/CampoAdmin.test.jsx`
- `src/components/organisms/AdminCategoriasContenido.test.jsx`
- `src/components/organisms/AdminFormularioProducto.test.jsx`
- `src/components/organisms/AdminFormularioUsuario.test.jsx`
- `src/components/organisms/AdminGraficos.test.jsx`
- `src/components/organisms/AdminNavegacion.test.jsx`
- `src/components/organisms/AdminOrdenesContenido.test.jsx`
- `src/components/organisms/AdminPerfilContenido.test.jsx`
- `src/components/organisms/AdminResumen.test.jsx`
- `src/components/organisms/AdminTablaProductos.test.jsx`
- `src/components/organisms/AdminTablaUsuarios.test.jsx`
- `src/components/pages/admin/AdminDashboard.test.jsx`
- `src/components/pages/admin/AdminFormularioProductoPage.test.jsx`
- `src/components/pages/admin/AdminFormularioUsuarioPage.test.jsx`
- `src/components/pages/admin/AdminOrdenes.test.jsx`
- `src/components/pages/admin/AdminPerfil.test.jsx`
- `src/components/pages/admin/AdminProductos.test.jsx`
- `src/components/pages/admin/AdminUsuarios.test.jsx`
- `src/components/templates/LayoutAdmin.test.jsx`
- `src/containers/AdminBoletaContainer.test.jsx`
- `src/containers/AdminCategoriasContainer.test.jsx`
- `src/containers/AdminContactosContainer.test.jsx`
- `src/containers/AdminCriticosContainer.test.jsx`
- `src/containers/AdminDashboardContainer.test.jsx`
- `src/containers/AdminFormularioProductoContainer.test.jsx`
- `src/containers/AdminFormularioUsuarioContainer.test.jsx`
- `src/containers/AdminHistorialUsuarioContainer.test.jsx`
- `src/containers/AdminOrdenesContainer.test.jsx`
- `src/containers/AdminPerfilContainer.test.jsx`
- `src/containers/AdminProductosContainer.test.jsx`
- `src/containers/AdminReportesContainer.test.jsx`
- `src/containers/AdminUsuariosContainer.test.jsx`
