package com.gaselvolcan.mscontenido.controller;

import com.gaselvolcan.mscontenido.dto.*;
import com.gaselvolcan.mscontenido.service.ContenidoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import jakarta.validation.Valid;
import com.gaselvolcan.mscontenido.service.PermisoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// Expone las operaciones REST de contenido.
@Slf4j
@RestController
@Tag(name = "Contenido", description = "Información pública de la tienda")
@RequestMapping("/api/v1/contenidos")
public class ContenidoController {

    @Autowired
    private ContenidoService contenidoService;

    @Autowired
    private PermisoService permisoService;

    // Endpoint para consultar blogs
    @GetMapping
    @Operation(summary = "Consultar blogs")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    public ResponseEntity<ContenidoDTO> datos() {
        log.info("GET recibido en /api/v1/contenidos");

        ContenidoDTO respuesta = contenidoService.datos();

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para publicar un blog
    @PostMapping("/blogs")
    public ResponseEntity<Integer> crear(@Valid @RequestBody BlogRequestDTO datos, @RequestHeader(value = "Cookie", required = false) String sesion) {
        permisoService.administrador(sesion);
        return new ResponseEntity<>(contenidoService.guardarBlog(null, datos), HttpStatus.CREATED);
    }

    // Endpoint para modificar un blog
    @PutMapping("/blogs/{idBlog}")
    public ResponseEntity<Integer> editar(@PathVariable Integer idBlog, @Valid @RequestBody BlogRequestDTO datos, @RequestHeader(value = "Cookie", required = false) String sesion) {
        permisoService.administrador(sesion);
        return new ResponseEntity<>(contenidoService.guardarBlog(idBlog, datos), HttpStatus.OK);
    }

    // Endpoint para eliminar un blog
    @DeleteMapping("/blogs/{idBlog}")
    public ResponseEntity<Void> eliminar(@PathVariable Integer idBlog, @RequestHeader(value = "Cookie", required = false) String sesion) {
        permisoService.administrador(sesion);
        contenidoService.eliminarBlog(idBlog);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
