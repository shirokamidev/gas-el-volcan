package com.gaselvolcan.msacceso.controller;

import com.gaselvolcan.msacceso.dto.*;
import com.gaselvolcan.msacceso.model.Cuenta;
import com.gaselvolcan.msacceso.service.AccesoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

// Expone las operaciones REST de acceso.
@Slf4j
@RestController
@Tag(name = "Acceso y usuarios", description = "Gestión de sesiones, perfiles y cuentas")
@RequestMapping("/api/v1/accesos")
public class AccesoController {

    @Autowired
    private AccesoService accesoService;

    @Value("${COOKIE_SECURE:false}")
    private boolean cookieSegura;

    // Método para construir la cookie de sesión sin exponerla a JavaScript
    private ResponseCookie crearCookie(String identificador) {
        return ResponseCookie.from("VOLCAN_SESION", identificador)
                .httpOnly(true)
                .secure(cookieSegura)
                .sameSite("Strict")
                .path("/api/v1")
                .build();
    }

    // Método para eliminar la cookie al cerrar la sesión
    private ResponseCookie eliminarCookie() {
        return ResponseCookie.from("VOLCAN_SESION", "")
                .httpOnly(true)
                .secure(cookieSegura)
                .sameSite("Strict")
                .path("/api/v1")
                .maxAge(0)
                .build();
    }

    // Endpoint para iniciar sesión
    @PostMapping("/login")
    @Operation(summary = "Iniciar sesión")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> login(@Valid @RequestBody LoginRequestDTO datos) {
        log.info("POST recibido en /api/v1/accesos/login");

        Cuenta usuario = accesoService.autenticar(datos.getCorreo(), datos.getPassword());
        UsuarioResponseDTO respuestaLogin = accesoService.datos(usuario);
        String identificador = accesoService.iniciar(usuario);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add(HttpHeaders.SET_COOKIE, crearCookie(identificador).toString());
        encabezados.setCacheControl("no-store");
        respuestaLogin.setUltimoLogin(usuario.getUltimoLogin());

        return new ResponseEntity<>(respuestaLogin, encabezados, HttpStatus.OK);
    }

    // Endpoint para consultar sesión activa
    @GetMapping("/sesion")
    @Operation(summary = "Consultar sesión activa")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    public ResponseEntity<UsuarioResponseDTO> sesion(@CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion) {
        log.info("GET recibido en /api/v1/accesos/sesion");

        UsuarioResponseDTO respuesta = accesoService.datos(accesoService.validar(autorizacion));

        HttpHeaders encabezados = new HttpHeaders();
        encabezados.setCacheControl("no-store");

        return new ResponseEntity<>(respuesta, encabezados, HttpStatus.OK);
    }

    // Endpoint para renovar la sesión cuando el usuario está activo
    @PutMapping("/sesion")
    @Operation(summary = "Renovar sesión activa")
    @ApiResponse(responseCode = "204", description = "Sesión renovada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o vencida")
    public ResponseEntity<Void> renovarSesion(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion
    ) {
        log.info("PUT recibido en /api/v1/accesos/sesion");

        accesoService.renovarSesion(autorizacion);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // Endpoint para comprobar permiso de administrador
    @GetMapping("/administrador")
    @Operation(summary = "Comprobar permiso de administrador")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    public ResponseEntity<Void> administrador(@CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion) {
        log.info("GET recibido en /api/v1/accesos/administrador");

        accesoService.administrador(autorizacion);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    // Endpoint para cerrar sesión
    @PostMapping("/logout")
    @Operation(summary = "Cerrar sesión")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Credenciales incorrectas")
    public ResponseEntity<Void> logout(@CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion) {
        log.info("POST recibido en /api/v1/accesos/logout");

        accesoService.cerrar(autorizacion);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add(HttpHeaders.SET_COOKIE, eliminarCookie().toString());

        return new ResponseEntity<>(encabezados, HttpStatus.NO_CONTENT);
    }

    // Endpoint para registrar cliente
    @PostMapping("/registro")
    @Operation(summary = "Registrar cliente")
    @ApiResponse(responseCode = "201", description = "Registro creado correctamente")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> registro(@Valid @RequestBody RegistroRequestDTO datos) {
        log.info("POST recibido en /api/v1/accesos/registro");

        Cuenta cuentaRegistrada = accesoService.registrarCliente(datos);
        UsuarioResponseDTO respuesta = accesoService.datos(cuentaRegistrada);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para actualizar perfil
    @PutMapping("/perfil")
    @Operation(summary = "Actualizar perfil")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> perfil(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Valid @RequestBody UsuarioRequestDTO datos
    ) {
        log.info("PUT recibido en /api/v1/accesos/perfil");

        UsuarioResponseDTO respuesta = accesoService.actualizarPerfil(autorizacion, datos);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para cambiar contraseña
    @PutMapping("/password")
    @Operation(summary = "Cambiar contraseña")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> clave(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Valid @RequestBody ClaveRequestDTO datos
    ) {
        log.info("PUT recibido en /api/v1/accesos/password");

        Cuenta cuenta = accesoService.validar(autorizacion);
        accesoService.actualizarClave(cuenta, datos.getActual(), datos.getNueva());
        UsuarioResponseDTO respuestaCambioClave = accesoService.datos(cuenta);
        String identificador = accesoService.iniciar(cuenta);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add(HttpHeaders.SET_COOKIE, crearCookie(identificador).toString());
        encabezados.setCacheControl("no-store");

        return new ResponseEntity<>(respuestaCambioClave, encabezados, HttpStatus.OK);
    }

    // Endpoint para eliminar cuenta propia
    @DeleteMapping("/perfil")
    @Operation(summary = "Eliminar cuenta propia")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<Void> eliminarPerfil(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Valid @RequestBody EliminarCuentaRequestDTO datos
    ) {
        log.info("DELETE recibido en /api/v1/accesos/perfil");

        Cuenta cuenta = accesoService.validar(autorizacion);
        accesoService.autenticar(cuenta.getCorreoCuenta(), datos.getPassword());
        accesoService.eliminar(cuenta);
        HttpHeaders encabezados = new HttpHeaders();
        encabezados.add(HttpHeaders.SET_COOKIE, eliminarCookie().toString());

        return new ResponseEntity<>(encabezados, HttpStatus.NO_CONTENT);
    }

    // Endpoint para listar usuarios
    @GetMapping("/usuarios")
    @Operation(summary = "Listar usuarios")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "204", description = "Consulta exitosa sin registros")
    public ResponseEntity<List<UsuarioResponseDTO>> usuarios(@CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion) {
        log.info("GET recibido en /api/v1/accesos/usuarios");

        accesoService.administrador(autorizacion);
        List<UsuarioResponseDTO> respuesta = accesoService.listar();

        if (respuesta.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(respuesta, HttpStatus.OK);
        }
    }

    // Endpoint para crear usuario
    @PostMapping("/usuarios")
    @Operation(summary = "Crear usuario")
    @ApiResponse(responseCode = "201", description = "Registro creado correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> crear(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Valid @RequestBody RegistroRequestDTO datos
    ) {
        log.info("POST recibido en /api/v1/accesos/usuarios");

        accesoService.administrador(autorizacion);
        Cuenta cuentaCreada = accesoService.crearUsuario(datos);
        UsuarioResponseDTO respuesta = accesoService.datos(cuentaCreada);

        return new ResponseEntity<>(respuesta, HttpStatus.CREATED);
    }

    // Endpoint para editar usuario
    @PutMapping("/usuarios/{idCuenta}")
    @Operation(summary = "Editar usuario")
    @ApiResponse(responseCode = "200", description = "Operación realizada correctamente")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    @ApiResponse(responseCode = "400", description = "Datos ingresados no válidos")
    public ResponseEntity<UsuarioResponseDTO> editar(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Parameter(description = "Identificador del registro") @PathVariable Integer idCuenta,
            @Valid @RequestBody UsuarioRequestDTO datos
    ) {
        log.info("PUT recibido en /api/v1/accesos/usuarios/{idCuenta}");

        accesoService.administrador(autorizacion);
        UsuarioResponseDTO respuesta = accesoService.actualizarUsuario(idCuenta, datos);

        return new ResponseEntity<>(respuesta, HttpStatus.OK);
    }

    // Endpoint para eliminar usuario
    @DeleteMapping("/usuarios/{idCuenta}")
    @Operation(summary = "Eliminar usuario")
    @ApiResponse(responseCode = "204", description = "Operación realizada sin contenido")
    @ApiResponse(responseCode = "401", description = "Sesión inválida o credenciales incorrectas")
    @ApiResponse(responseCode = "403", description = "Acceso no autorizado")
    @ApiResponse(responseCode = "404", description = "Registro no encontrado")
    @ApiResponse(responseCode = "409", description = "Conflicto con los datos existentes")
    public ResponseEntity<Void> eliminar(
            @CookieValue(value = "VOLCAN_SESION", required = false) String autorizacion,
            @Parameter(description = "Identificador del registro") @PathVariable Integer idCuenta
    ) {
        log.info("DELETE recibido en /api/v1/accesos/usuarios/{idCuenta}");

        accesoService.administrador(autorizacion);
        Cuenta cuentaEncontrada = accesoService.buscar(idCuenta);
        accesoService.eliminar(cuentaEncontrada);

        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
