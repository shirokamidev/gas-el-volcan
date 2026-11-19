package com.gaselvolcan.mscatalogo.exception;

import com.gaselvolcan.mscatalogo.dto.ErrorResponseDTO;
import feign.FeignException;
import jakarta.validation.ConstraintViolationException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Atrapa automáticamente las excepciones de validación de los DTOs (@NotBlank, @Email, @Size, etc.) en cualquier controlador
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponseDTO> manejarErroresDeValidacion(MethodArgumentNotValidException excepcion) {

        // Extraemos el primer error de validación detectado por jakarta.validation
        FieldError errorDeValidacion = excepcion.getBindingResult().getFieldError();
        String mensajeDeError;

        // Verificamos explícitamente si existe un error mapeado para extraer su mensaje personalizado
        if (errorDeValidacion != null) {
            mensajeDeError = errorDeValidacion.getDefaultMessage();
        } else {
            mensajeDeError = "Error de validación en los datos ingresados.";
        }

        log.warn("Bloqueado por validación de DTO: {}", mensajeDeError);

        // Armamos la respuesta usando nuestro DTO estándar para que el JSON no cambie de estructura visual para el cliente
        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error de validación: " + mensajeDeError);

        return new ResponseEntity<>(respuestaError, HttpStatus.BAD_REQUEST);
    }

    // Atrapa excepciones de validación que ocurren directamente en las entidades (Model) al intentar guardar en la base de datos
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponseDTO> manejarErroresDeModelo(ConstraintViolationException excepcion) {

        String mensajeDeError;

        // Verificamos si la lista de violaciones trae mensajes para extraer el primero, sino ponemos uno por defecto
        if (excepcion.getConstraintViolations() != null && !excepcion.getConstraintViolations().isEmpty()) {
            mensajeDeError = excepcion.getConstraintViolations().iterator().next().getMessage();
        } else {
            mensajeDeError = "Error de validación en la base de datos.";
        }

        log.warn("Bloqueado por validación de Entidad/Model: {}", mensajeDeError);

        // Armamos la respuesta usando nuestro DTO estándar
        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error de validación: " + mensajeDeError);

        return new ResponseEntity<>(respuestaError, HttpStatus.BAD_REQUEST);
    }

    // Atrapa errores de sintaxis cuando el cliente envía un JSON mal formado o tipos de datos incorrectos
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponseDTO> manejarJsonMalFormado(HttpMessageNotReadableException excepcion) {

        log.warn("Bloqueado por sintaxis: JSON mal formado en la petición.");

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: El formato del JSON enviado es inválido o contiene errores de sintaxis.");

        return new ResponseEntity<>(respuestaError, HttpStatus.BAD_REQUEST);
    }

    // Atrapa el error cuando se intenta acceder a un endpoint con un verbo HTTP incorrecto (Ej. POST en vez de GET)
    @ExceptionHandler(org.springframework.web.HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ErrorResponseDTO> manejarMetodoHttpNoSoportado(org.springframework.web.HttpRequestMethodNotSupportedException excepcion) {

        String metodoSoportado;

        if (excepcion.getSupportedHttpMethods() != null) {
            metodoSoportado = excepcion.getSupportedHttpMethods().toString();
        } else {
            metodoSoportado = "el método correcto";
        }

        log.warn("Bloqueado por método HTTP incorrecto: Se intentó usar {} pero el endpoint requiere {}", excepcion.getMethod(), metodoSoportado);

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: El método HTTP utilizado ('" + excepcion.getMethod() + "') no está soportado para esta ruta. Por favor, utiliza " + metodoSoportado + ".");

        return new ResponseEntity<>(respuestaError, HttpStatus.METHOD_NOT_ALLOWED);
    }

    // Atrapa el error cuando la URL requiere un parámetro (?variable=) y el usuario no lo envía
    @ExceptionHandler(org.springframework.web.bind.MissingServletRequestParameterException.class)
    public ResponseEntity<ErrorResponseDTO> manejarParametroFaltante(org.springframework.web.bind.MissingServletRequestParameterException excepcion) {

        String nombreParametro = excepcion.getParameterName();
        log.warn("Bloqueado por parámetro faltante: Se requiere el parámetro de URL '?{}='", nombreParametro);

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: Falta el parámetro obligatorio '" + nombreParametro + "' en la URL.");

        return new ResponseEntity<>(respuestaError, HttpStatus.BAD_REQUEST);
    }

    // Atrapa el error cuando el usuario envía un texto donde iba un número (Ej. /usuarios/hola en vez de /usuarios/1)
    @ExceptionHandler(org.springframework.web.method.annotation.MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ErrorResponseDTO> manejarTipoDeDatoIncorrecto(org.springframework.web.method.annotation.MethodArgumentTypeMismatchException excepcion) {

        String nombreParametro = excepcion.getName();
        log.warn("Bloqueado por tipo de dato inválido en el parámetro: {}", nombreParametro);

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: El valor enviado para el parámetro '" + nombreParametro + "' no es del tipo correcto.");

        return new ResponseEntity<>(respuestaError, HttpStatus.BAD_REQUEST);
    }

    // Atrapa el error cuando envían un formato que no es JSON (Ej. envían texto plano o XML desde Postman)
    @ExceptionHandler(org.springframework.web.HttpMediaTypeNotSupportedException.class)
    public ResponseEntity<ErrorResponseDTO> manejarFormatoNoSoportado(org.springframework.web.HttpMediaTypeNotSupportedException excepcion) {

        log.warn("Bloqueado por formato incorrecto: Content-Type no soportado.");

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: Formato de datos no soportado. Por favor asegúrese de enviar un 'application/json'.");

        return new ResponseEntity<>(respuestaError, HttpStatus.UNSUPPORTED_MEDIA_TYPE);
    }

    // Atrapa el error cuando se intenta acceder a una ruta que no existe en el microservicio
    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ErrorResponseDTO> manejarRutaNoEncontrada(NoResourceFoundException excepcion) {

        log.warn("Bloqueado por ruta inexistente: {}", excepcion.getMessage());

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error en la petición: La ruta solicitada no existe.");

        return new ResponseEntity<>(respuestaError, HttpStatus.NOT_FOUND);
    }

    // Devuelve el estado HTTP definido por la lógica de negocio
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ErrorResponseDTO> manejarEstado(ResponseStatusException excepcion) {

        String mensaje = excepcion.getReason();

        if (mensaje == null || mensaje.isBlank()) {
            mensaje = "No fue posible completar la operación.";
        }

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta(mensaje);

        return new ResponseEntity<>(respuestaError, excepcion.getStatusCode());
    }

    // Controla los conflictos de claves únicas y relaciones de la base de datos
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ErrorResponseDTO> manejarIntegridad(DataIntegrityViolationException excepcion) {

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Conflicto con los registros existentes.");

        return new ResponseEntity<>(respuestaError, HttpStatus.CONFLICT);
    }

    // Conserva los estados de error recibidos desde otro microservicio.
    @ExceptionHandler(FeignException.class)
    public ResponseEntity<ErrorResponseDTO> manejarErrorMicroservicio(FeignException excepcion) {
        HttpStatus estado = HttpStatus.resolve(excepcion.status());
        ErrorResponseDTO respuestaError = new ErrorResponseDTO();

        if (estado == null || estado.is5xxServerError()) {
            respuestaError.setMensajeRespuesta("No se pudo conectar con el servicio solicitado.");
            return new ResponseEntity<>(respuestaError, HttpStatus.SERVICE_UNAVAILABLE);
        }
        respuestaError.setMensajeRespuesta("No fue posible completar la solicitud.");

        return new ResponseEntity<>(respuestaError, estado);
    }

    // Atrapa cualquier error interno inesperado para evitar exponer detalles técnicos al frontend
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponseDTO> manejarErroresInesperados(Exception excepcion) {

        log.error("Error interno del servidor: {}", excepcion.getMessage(), excepcion);

        ErrorResponseDTO respuestaError = new ErrorResponseDTO();
        respuestaError.setMensajeRespuesta("Error interno del servidor. Contacte a soporte si el problema persiste.");

        return new ResponseEntity<>(respuestaError, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
