package com.gaselvolcan.mslogistica.controller;

import com.gaselvolcan.mslogistica.dto.ComunaRegionDTO;
import com.gaselvolcan.mslogistica.dto.LogisticaDTO;
import com.gaselvolcan.mslogistica.service.LogisticaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

// Expone las operaciones REST de logistica.
@Slf4j
@RestController
@RequestMapping("/api/v1/logistica")
@Tag(name = "API Logística", description = "Consulta de regiones, comunas, zonas y sucursales")
public class LogisticaController {

    @Autowired
    private LogisticaService logisticaService;

    // Endpoint para entrega la información de cobertura y sucursales de la tienda
    @GetMapping
    @Operation(summary = "Consultar regiones, comunas y sucursales")
    @ApiResponse(responseCode = "200", description = "Información de cobertura obtenida correctamente")
    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    public ResponseEntity<LogisticaDTO> datos() {
        log.info("GET en /api/v1/logistica");

        LogisticaDTO respuesta = logisticaService.datos();

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }
    // Endpoint para consultar una comuna por su ID
    @GetMapping("/comunas/{idComuna}")
    @Operation(summary = "Consultar comuna por ID")
    @ApiResponse(responseCode = "200", description = "Comuna encontrada")
    @ApiResponse(responseCode = "404", description = "Comuna no encontrada")
    public ResponseEntity<ComunaRegionDTO> buscarPorId(@PathVariable Integer idComuna) {
        log.info("GET recibido en /api/v1/logistica/comunas/{idComuna}");

        ComunaRegionDTO respuesta = logisticaService.buscarPorId(idComuna);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para buscar una comuna por nombre
    @GetMapping("/comunas")
    @Operation(summary = "Buscar comuna por nombre")
    @ApiResponse(responseCode = "200", description = "Comuna encontrada")
    @ApiResponse(responseCode = "404", description = "Comuna no encontrada")
    public ResponseEntity<ComunaRegionDTO> buscarPorNombre(@RequestParam String nombreComuna) {
        log.info("GET recibido en /api/v1/logistica/comunas");

        ComunaRegionDTO respuesta = logisticaService.buscarPorNombre(nombreComuna);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }
}
