package com.gaselvolcan.mscontacto.controller;

import com.gaselvolcan.mscontacto.dto.*;
import com.gaselvolcan.mscontacto.service.ContactoService;
import com.gaselvolcan.mscontacto.service.PermisoService;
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

// Expone las operaciones REST de contacto.
@Slf4j
@RestController
@Tag(name = "Contacto", description = "Recepción, consulta y respuesta de mensajes")
@RequestMapping("/api/v1/contactos")
public class ContactoController {

    @Autowired
    private ContactoService contactoService;

    @Autowired
    private PermisoService permisoService;

    // Endpoint para registrar una consulta desde la tienda
    @PostMapping
    @Operation(summary = "Registrar mensaje de contacto")
    @ApiResponse(responseCode = "201", description = "Mensaje registrado con código privado")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<ContactoCreadoDTO> crear(@Valid @RequestBody ContactoDTO contacto) {
        log.info("POST recibido en /api/v1/contactos");

        ContactoCreadoDTO respuesta = contactoService.guardar(contacto);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para listar las consultas para la administración
    @GetMapping
    @Operation(summary = "Listar mensajes de contacto")
    @ApiResponse(responseCode = "200", description = "Listado obtenido correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<ContactoResponseDTO>> listar(@RequestHeader(value = "Cookie", required = false) String sesion) {
        log.info("GET recibido en /api/v1/contactos");

        permisoService.administrador(sesion);
        List<ContactoResponseDTO> respuesta = contactoService.listar();

        if (respuesta.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        }
    }

    // Endpoint para consultar el detalle de un mensaje desde el panel administrativo
    @GetMapping("/{idContacto}")
    @Operation(summary = "Consultar detalle de mensaje")
    @ApiResponse(responseCode = "200", description = "Mensaje encontrado")
    @ApiResponse(responseCode = "401", description = "Sesión inválida")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Mensaje no encontrado")
    public ResponseEntity<ContactoResponseDTO> detalle(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idContacto,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("GET recibido en /api/v1/contactos/{idContacto}");

        permisoService.administrador(sesion);
        ContactoResponseDTO respuesta = contactoService.detalle(idContacto);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para registrar la respuesta del administrador
    @PostMapping("/{idContacto}/respuesta")
    @Operation(summary = "Responder mensaje de contacto")
    @ApiResponse(responseCode = "201", description = "Respuesta registrada correctamente")
    @ApiResponse(responseCode = "400", description = "Respuesta no válida")
    @ApiResponse(responseCode = "401", description = "Sesión inválida")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Mensaje no encontrado")
    @ApiResponse(responseCode = "409", description = "Mensaje ya respondido")
    public ResponseEntity<ContactoResponseDTO> responder(
            @Parameter(description = "Identificador del registro") @PathVariable Integer idContacto,
            @Valid @RequestBody RespuestaRequestDTO datos,
            @RequestHeader(value = "Cookie", required = false) String sesion
    ) {
        log.info("POST recibido en /api/v1/contactos/{idContacto}/respuesta");

        Integer administradorId = permisoService.administrador(sesion);
        ContactoResponseDTO respuesta = contactoService.responder(idContacto, datos, administradorId);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para recupera el estado y la respuesta mediante el código privado
    @PostMapping("/seguimiento")
    @Operation(summary = "Consultar estado y respuesta de un mensaje")
    @ApiResponse(responseCode = "200", description = "Consulta encontrada")
    @ApiResponse(responseCode = "400", description = "Código no válido")
    @ApiResponse(responseCode = "404", description = "Código no encontrado")
    public ResponseEntity<SeguimientoContactoDTO> consultar(@Valid @RequestBody ConsultaContactoDTO datos) {
        log.info("POST recibido en /api/v1/contactos/seguimiento");

        SeguimientoContactoDTO respuesta = contactoService.consultar(datos);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }
}
