package com.gaselvolcan.msventa.controller;

import com.gaselvolcan.msventa.dto.*;
import com.gaselvolcan.msventa.service.CarritoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Expone las operaciones REST de carrito.
@Slf4j
@RestController
@Tag(name = "Carrito", description = "Consulta y persistencia del carrito de compras")
@RequestMapping("/api/v1/carritos")
public class CarritoController {

    @Autowired
    private CarritoService carritoService;

    // Endpoint para consultar productos del carrito
    @GetMapping
    @Operation(summary = "Consultar productos del carrito")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin productos en el carrito")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "503", description = "Servicio no disponible")
    public ResponseEntity<List<DetalleCarritoDTO>> listar(@RequestHeader(value = "X-Carrito-Id", required = false) String existente) {
        log.info("GET recibido en /api/v1/carritos");

        String identificadorCarrito = carritoService.identificador(existente);
        List<DetalleCarritoDTO> listado = carritoService.listar(identificadorCarrito);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add("X-Carrito-Id", identificadorCarrito);

        if (listado.isEmpty()) {
            return new ResponseEntity<>(encabezados, HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(listado, encabezados, HttpStatus.OK);
        }
    }

    // Endpoint para actualizar productos del carrito
    @PutMapping
    @Operation(summary = "Actualizar productos del carrito")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "503", description = "Servicio no disponible")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<List<DetalleCarritoDTO>> guardar(
            @RequestHeader(value = "X-Carrito-Id", required = false) String existente,
            @Valid @RequestBody List<@Valid DetalleCarritoDTO> items
    ) {
        log.info("PUT recibido en /api/v1/carritos");

        String identificadorCarrito = carritoService.identificador(existente);
        List<DetalleCarritoDTO> listado = carritoService.guardar(identificadorCarrito, items);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add("X-Carrito-Id", identificadorCarrito);

        return new ResponseEntity<>(listado, encabezados, HttpStatus.OK);
    }
}
