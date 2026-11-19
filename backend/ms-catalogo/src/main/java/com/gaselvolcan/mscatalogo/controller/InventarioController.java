package com.gaselvolcan.mscatalogo.controller;

import com.gaselvolcan.mscatalogo.dto.ProductoCantidadDTO;
import com.gaselvolcan.mscatalogo.dto.ReservaProductoDTO;
import com.gaselvolcan.mscatalogo.service.InventarioService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Expone las operaciones REST de inventario.
@Slf4j
@RestController
@RequestMapping("/api/v1/inventarios")
@io.swagger.v3.oas.annotations.Hidden
public class InventarioController {

    @Autowired
    private InventarioService inventarioService;

    @PostMapping("/reservar")
    public ResponseEntity<List<ReservaProductoDTO>> reservar(@Valid @RequestBody List<@Valid ProductoCantidadDTO> items) {
        log.info("POST recibido en /api/v1/inventarios/reservar");

        List<ReservaProductoDTO> respuesta = inventarioService.reservar(items);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    @PostMapping("/devolver")
    public ResponseEntity<Void> devolver(@Valid @RequestBody List<@Valid ProductoCantidadDTO> items) {
        log.info("POST recibido en /api/v1/inventarios/devolver");

        inventarioService.devolver(items);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
