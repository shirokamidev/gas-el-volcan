package com.gaselvolcan.mscatalogo.controller;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.service.OfertaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Expone las operaciones REST de oferta.
@Slf4j
@RestController
@Tag(name = "Ofertas", description = "Consulta de ofertas disponibles")
@RequestMapping("/api/v1/ofertas")
public class OfertaController {

    @Autowired
    private OfertaService ofertaService;

    // Endpoint para listar ofertas
    @GetMapping
    @Operation(summary = "Listar ofertas")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<OfertaDTO>> listar() {
        log.info("GET recibido en /api/v1/ofertas");

        List<OfertaDTO> listado = ofertaService.listarDTO();

        if (listado.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(listado, HttpStatus.OK);
        }
    }

    // Endpoint para buscar oferta por ID
    @GetMapping("/{idOferta}")
    @Operation(summary = "Buscar oferta por ID")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    public ResponseEntity<OfertaDTO> buscar(@Parameter(description = "Identificador del registro") @PathVariable Integer idOferta) {
        log.info("GET recibido en /api/v1/ofertas/{idOferta}");

        OfertaDTO encontrado = ofertaService.buscarDTO(idOferta);

        if (encontrado != null) {
            return new ResponseEntity<>(encontrado, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}
