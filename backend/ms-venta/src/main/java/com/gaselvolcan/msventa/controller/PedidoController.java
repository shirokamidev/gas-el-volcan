package com.gaselvolcan.msventa.controller;

import com.gaselvolcan.msventa.dto.*;
import com.gaselvolcan.msventa.service.PedidoService;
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

import java.util.*;

// Expone las operaciones REST de pedido.
@Slf4j
@RestController
@Tag(name = "Pedidos", description = "Registro, consulta y seguimiento de compras")
@RequestMapping("/api/v1/pedidos")
public class PedidoController {

    @Autowired
    private PedidoService pedidoService;

    // Endpoint para consultar los estados y la duración del recorrido
    @GetMapping("/configuracion")
    @Operation(summary = "Consultar configuración del seguimiento de pedidos")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    public ResponseEntity<ConfiguracionPedidoDTO> configuracion() {
        log.info("GET recibido en /api/v1/pedidos/configuracion");

        ConfiguracionPedidoDTO respuesta = pedidoService.configuracion();

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para listar pedidos según el usuario
    @GetMapping
    @Operation(summary = "Listar pedidos según el usuario")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "503", description = "Servicio no disponible")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<PedidoResponseDTO>> listar(@RequestHeader(value = "Cookie", required = false) String sesion) {
        log.info("GET recibido en /api/v1/pedidos");

        List<PedidoResponseDTO> respuesta = pedidoService.listar(sesion);

        if (respuesta.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        }
    }

    // Endpoint para registrar pedido de compra
    @PostMapping
    @Operation(summary = "Registrar pedido de compra")
    @ApiResponse(responseCode = "201", description = "Registro creado correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "503", description = "Servicio no disponible")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<PedidoResponseDTO> crear(
            @RequestHeader(value = "Cookie", required = false) String sesion,
            @Valid @RequestBody PedidoRequestDTO datos
    ) {
        log.info("POST recibido en /api/v1/pedidos");

        PedidoResponseDTO respuesta = pedidoService.crear(sesion, datos);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para actualizar estado de pedido
    @PutMapping("/{idPedido}/estado")
    @Operation(summary = "Actualizar estado de pedido")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<PedidoResponseDTO> estado(
            @RequestHeader(value = "Cookie", required = false) String sesion,
            @Parameter(description = "Identificador del pedido") @PathVariable Integer idPedido,
            @Valid @RequestBody EstadoPedidoDTO datos
    ) {
        log.info("PUT recibido en /api/v1/pedidos/{idPedido}/estado");

        PedidoResponseDTO respuesta = pedidoService.actualizar(sesion, idPedido, datos.getEtapa());

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para rastrear pedido por número y RUT
    @PostMapping("/rastreo")
    @Operation(summary = "Rastrear pedido por número y RUT")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<PedidoResponseDTO> rastreo(@Valid @RequestBody RastreoRequestDTO datos) {
        log.info("POST recibido en /api/v1/pedidos/rastreo");

        PedidoResponseDTO respuesta = pedidoService.rastrear(datos.getNumero(), datos.getRut());

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }
}
