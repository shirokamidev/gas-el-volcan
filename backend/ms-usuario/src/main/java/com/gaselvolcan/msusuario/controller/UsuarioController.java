package com.gaselvolcan.msusuario.controller;

import com.gaselvolcan.msusuario.dto.PerfilDTO;
import com.gaselvolcan.msusuario.service.UsuarioService;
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

// Expone las operaciones internas del microservicio.
@Slf4j
@RestController
@Tag(name = "Usuarios", description = "Gestión interna de perfiles y preferencias")
@RequestMapping("/api/v1/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    // Endpoint para consultar el perfil por su identificador
    @GetMapping("/{idUsuario}")
    @Operation(summary = "Consultar perfil")
    @ApiResponse(responseCode = "200", description = "Perfil encontrado")
    @ApiResponse(responseCode = "404", description = "Perfil no encontrado")
    public ResponseEntity<PerfilDTO> buscar(@Parameter(description = "Identificador del registro") @PathVariable Integer idUsuario) {
        log.info("GET recibido en /api/v1/usuarios/{idUsuario}");

        PerfilDTO respuesta = usuarioService.buscar(idUsuario);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para guardar los datos del perfil
    @PutMapping("/{idUsuario}")
    @Operation(summary = "Guardar perfil")
    @ApiResponse(responseCode = "200", description = "Perfil guardado")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    @ApiResponse(responseCode = "409", description = "RUT registrado")
    public ResponseEntity<PerfilDTO> guardar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idUsuario,
            @RequestBody @Valid PerfilDTO perfil
    ) {
        log.info("PUT recibido en /api/v1/usuarios/{idUsuario}");

        PerfilDTO respuesta = usuarioService.guardar(idUsuario, perfil);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para eliminar el perfil por su identificador
    @DeleteMapping("/{idUsuario}")
    @Operation(summary = "Eliminar perfil")
    @ApiResponse(responseCode = "204", description = "Perfil eliminado")
    public ResponseEntity<Void> eliminar(@Parameter(description = "Identificador del registro") @PathVariable Integer idUsuario) {
        log.info("DELETE recibido en /api/v1/usuarios/{idUsuario}");

        usuarioService.eliminar(idUsuario);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
