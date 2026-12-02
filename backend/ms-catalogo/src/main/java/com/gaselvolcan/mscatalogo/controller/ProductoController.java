package com.gaselvolcan.mscatalogo.controller;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.service.PermisoService;
import com.gaselvolcan.mscatalogo.service.ProductoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Expone las operaciones REST de producto.
@Slf4j
@RestController
@Tag(name = "Productos", description = "Gestión de productos de la tienda")
@RequestMapping("/api/v1/productos")
public class ProductoController {

    @Autowired
    private PermisoService permisoService;

    @Autowired
    private ProductoService productoService;

    // Endpoint para listar productos
    @GetMapping
    @Operation(summary = "Listar productos")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<ProductoDTO>> listar() {
        log.info("GET recibido en /api/v1/productos");

        List<ProductoDTO> listado = productoService.listarDTO();

        if (listado.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(listado, HttpStatus.OK);
        }
    }

    // Endpoint para buscar producto por ID
    @GetMapping("/{idProducto}")
    @Operation(summary = "Buscar producto por ID")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    public ResponseEntity<ProductoDTO> buscar(@Parameter(description = "Identificador del registro") @PathVariable Integer idProducto) {
        log.info("GET recibido en /api/v1/productos/{idProducto}");

        ProductoDTO encontrado = productoService.buscarDTO(idProducto);

        if (encontrado != null) {
            return new ResponseEntity<>(encontrado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // Endpoint para crear producto
    @PostMapping
    @Operation(summary = "Crear producto")
    @ApiResponse(responseCode = "201", description = "Registro creado correctamente")
    @ApiResponse(responseCode = "400", description = "Solicitud inválida")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<ProductoDTO> crear(
            @Valid @RequestBody ProductoDTO datosSolicitud,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("POST recibido en /api/v1/productos");

        permisoService.administrador(sesion);
        ProductoDTO nuevo = productoService.agregar(datosSolicitud);

        if (nuevo != null) {
            return new ResponseEntity<>(nuevo, HttpStatus.CREATED);
        } else {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    // Endpoint para actualizar producto
    @PutMapping("/{idProducto}")
    @Operation(summary = "Actualizar producto")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "400", description = "Solicitud inválida")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<ProductoDTO> editar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idProducto,
            @Valid @RequestBody ProductoDTO datosSolicitud,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("PUT recibido en /api/v1/productos/{idProducto}");

        permisoService.administrador(sesion);
        ProductoDTO actualizado = productoService.actualizar(idProducto, datosSolicitud);

        if (actualizado != null) {
            return new ResponseEntity<>(actualizado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // Endpoint para eliminar producto
    @DeleteMapping("/{idProducto}")
    @Operation(summary = "Eliminar producto")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<Void> eliminar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idProducto,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("DELETE recibido en /api/v1/productos/{idProducto}");

        permisoService.administrador(sesion);
        boolean eliminado = productoService.eliminar(idProducto);

        if (eliminado) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
