package com.gaselvolcan.mspago.controller;

import com.gaselvolcan.mspago.dto.*;
import com.gaselvolcan.mspago.service.PagoService;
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

// Expone los medios de pago y las operaciones internas de venta.
@Slf4j
@RestController
@RequestMapping("/api/v1/pagos")
@Tag(name = "Pagos", description = "Medios de pago y comprobantes de compra")
public class PagoController {

    @Autowired
    private PagoService pagoService;

    // Endpoint para obtiene los medios de pago disponibles
    @GetMapping("/metodos")
    @Operation(summary = "Listar medios de pago")
    @ApiResponse(responseCode = "200", description = "Consulta realizada correctamente")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<MetodoPagoDTO>> metodos() {
        log.info("Solicitud de metodos en Pago");

        List<MetodoPagoDTO> respuesta = pagoService.listarMetodos();

        if (respuesta.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        }
    }

    // Endpoint para método para buscar el registro solicitado
    @GetMapping("/pedidos/{idPedido}")
    @Operation(summary = "Consultar pago de un pedido", hidden = true)
    @ApiResponse(responseCode = "200", description = "Pago encontrado")
    @ApiResponse(responseCode = "404", description = "Pago no encontrado")
    public ResponseEntity<PagoResponseDTO> buscar(@Parameter(description = "Identificador del registro") @PathVariable Integer idPedido) {
        log.info("Solicitud de buscar en Pago");

        PagoResponseDTO respuesta = pagoService.buscar(idPedido);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para registra los datos recibidos en la solicitud
    @PostMapping("")
    @Operation(summary = "Registrar pago pendiente", hidden = true)
    @ApiResponse(responseCode = "201", description = "Registro de pago obtenido correctamente")
    @ApiResponse(responseCode = "400", description = "Solicitud no válida")
    @ApiResponse(responseCode = "409", description = "Conflicto con un pago existente")

    public ResponseEntity<PagoResponseDTO> registrar(@RequestBody @Valid PagoRequestDTO datos) {
        log.info("Solicitud de registrar en Pago");

        PagoResponseDTO respuesta = pagoService.registrar(datos);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para método para eliminar el registro solicitado
    @DeleteMapping("/pedidos/{idPedido}")
    @Operation(summary = "Retirar registro no confirmado", hidden = true)
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    public ResponseEntity<Void> eliminar(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idPedido,
            @RequestParam("numero") String numero
    ) {
        log.info("Solicitud de eliminar en Pago");

        pagoService.eliminar(idPedido, numero);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
