package com.gaselvolcan.mscatalogo.controller;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.service.CategoriaService;
import com.gaselvolcan.mscatalogo.service.PermisoService;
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

// Expone las operaciones REST de categoria.
@Slf4j
@RestController
@Tag(name = "Categorías", description = "Gestión de categorías de la tienda")
@RequestMapping("/api/v1/categorias")
public class CategoriaController {

    @Autowired
    private PermisoService permisoService;

    @Autowired
    private CategoriaService categoriaService;

    // Endpoint para listar categorías
    @GetMapping
    @Operation(summary = "Listar categorías")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<CategoriaDTO>> listar() {
        log.info("GET recibido en /api/v1/categorias");

        List<CategoriaDTO> listado = categoriaService.listarDTO();

        if (listado.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(listado, HttpStatus.OK);
        }
    }

    // Endpoint para buscar categoría por ID
    @GetMapping("/{idCategoria}")
    @Operation(summary = "Buscar categoría por ID")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    public ResponseEntity<CategoriaDTO> buscar(@Parameter(description = "Identificador del registro") @PathVariable Integer idCategoria) {
        log.info("GET recibido en /api/v1/categorias/{idCategoria}");

        CategoriaDTO encontrado = categoriaService.buscarDTO(idCategoria);

        if (encontrado != null) {
            return new ResponseEntity<>(encontrado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // Endpoint para crear categoría
    @PostMapping
    @Operation(summary = "Crear categoría")
    @ApiResponse(responseCode = "201", description = "Registro creado correctamente")
    @ApiResponse(responseCode = "400", description = "Solicitud inválida")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<CategoriaDTO> crear(
            @Valid @RequestBody CategoriaDTO datosSolicitud,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("POST recibido en /api/v1/categorias");

        permisoService.administrador(sesion);
        CategoriaDTO nuevo = categoriaService.agregar(datosSolicitud);

        if (nuevo != null) {
            return new ResponseEntity<>(nuevo, HttpStatus.CREATED);
        } else {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    // Endpoint para actualizar categoría
    @PutMapping("/{idCategoria}")
    @Operation(summary = "Actualizar categoría")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "400", description = "Solicitud inválida")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<CategoriaDTO> editar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idCategoria,
            @Valid @RequestBody CategoriaDTO datosSolicitud,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("PUT recibido en /api/v1/categorias/{idCategoria}");

        permisoService.administrador(sesion);
        CategoriaDTO actualizado = categoriaService.actualizar(idCategoria, datosSolicitud);

        if (actualizado != null) {
            return new ResponseEntity<>(actualizado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // Endpoint para eliminar categoría
    @DeleteMapping("/{idCategoria}")
    @Operation(summary = "Eliminar categoría")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<Void> eliminar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idCategoria,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("DELETE recibido en /api/v1/categorias/{idCategoria}");

        permisoService.administrador(sesion);
        boolean eliminado = categoriaService.eliminar(idCategoria);

        if (eliminado) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
