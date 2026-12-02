package com.gaselvolcan.mscontacto.service;

import com.gaselvolcan.mscontacto.dto.*;
import com.gaselvolcan.mscontacto.model.Contacto;
import com.gaselvolcan.mscontacto.model.RespuestaContacto;
import com.gaselvolcan.mscontacto.repository.ContactoRepository;
import com.gaselvolcan.mscontacto.repository.RespuestaContactoRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.security.SecureRandom;

// Contiene la lógica de negocio de las consultas de contacto.
@Slf4j
@Service
public class ContactoService {

    @Autowired
    private ContactoRepository contactoRepository;

    @Autowired
    private RespuestaContactoRepository respuestaContactoRepository;

    // Método para registrar el mensaje y entregar un código privado de seguimiento
    public ContactoCreadoDTO guardar(ContactoDTO datos) {
        log.info("Operación guardar en Contacto");

        Contacto contacto = new Contacto();
        contacto.setNombreContacto(datos.getNombre().trim());
        contacto.setCorreoContacto(datos.getCorreo().trim());
        contacto.setTelefonoContacto(datos.getTelefono());
        contacto.setAsuntoContacto(datos.getAsunto());
        contacto.setMensajeContacto(datos.getMensaje().trim());
        contacto.setCodigoSeguimiento(generarCodigoSeguimiento());
        contacto.setFechaContacto(LocalDateTime.now());
        contactoRepository.save(contacto);

        ContactoCreadoDTO resultado = new ContactoCreadoDTO();
        resultado.setId(contacto.getIdContacto());
        resultado.setCodigo(contacto.getCodigoSeguimiento());

        return resultado;
    }

    // Método para generar un código privado aleatorio y evitar duplicados
    private String generarCodigoSeguimiento() {
        String caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        SecureRandom generador = new SecureRandom();
        String codigo;
        do {
            StringBuilder resultado = new StringBuilder();
            for (int posicion = 0; posicion < 20; posicion++) {
                resultado.append(caracteres.charAt(generador.nextInt(caracteres.length())));
            }
            codigo = resultado.toString();
        } while (contactoRepository.findByCodigoSeguimiento(codigo).isPresent());
        return codigo;
    }

    // Método para obtener los mensajes registrados desde el más reciente
    public List<ContactoResponseDTO> listar() {
        log.info("Operación listar en Contacto");

        List<ContactoResponseDTO> resultado = new ArrayList<>();

        for (Contacto contacto : contactoRepository.findAllByOrderByIdContactoDesc()) {
            resultado.add(convertir(contacto));
        }

        return resultado;
    }

    // Método para buscar una consulta administrativa por su identificador
    public ContactoResponseDTO detalle(Integer idContacto) {
        log.info("Operación detalle en Contacto");

        return convertir(buscar(idContacto));
    }

    // Método para guardar una única respuesta por consulta
    public ContactoResponseDTO responder(Integer idContacto, RespuestaRequestDTO datos, Integer administradorId) {
        log.info("Operación responder en Contacto");

        Contacto contacto = buscar(idContacto);

        if (respuestaContactoRepository.findByContacto_IdContacto(idContacto).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "La consulta ya fue respondida.");
        }

        RespuestaContacto respuesta = new RespuestaContacto();
        respuesta.setContacto(contacto);
        respuesta.setIdAdministrador(administradorId);
        respuesta.setMensajeRespuesta(datos.getMensaje().trim());
        respuesta.setFechaRespuesta(LocalDateTime.now());
        respuestaContactoRepository.saveAndFlush(respuesta);

        return convertir(contacto);
    }

    // Método para consultar una respuesta mediante el código privado sin mostrar correo ni teléfono
    public SeguimientoContactoDTO consultar(ConsultaContactoDTO datos) {
        log.info("Operación consultar en Contacto");

        String codigo = datos.getCodigo().trim();
        if (codigo.contains("-")) {
            codigo = codigo.toLowerCase(Locale.ROOT);
        } else {
            codigo = codigo.toUpperCase(Locale.ROOT);
        }
        Contacto contacto = contactoRepository.findByCodigoSeguimiento(codigo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Código de consulta no encontrado."));
        ContactoResponseDTO detalle = convertir(contacto);
        SeguimientoContactoDTO resultado = new SeguimientoContactoDTO();
        resultado.setAsunto(detalle.getAsunto());
        resultado.setMensaje(detalle.getMensaje());
        resultado.setFecha(detalle.getFecha());
        resultado.setEstado(detalle.getEstado());
        resultado.setRespuesta(detalle.getRespuesta());
        resultado.setFechaRespuesta(detalle.getFechaRespuesta());

        return resultado;
    }

    // Método para recuperar el registro solicitado o informar que no existe
    private Contacto buscar(Integer idContacto) {
        return contactoRepository.findById(idContacto)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Mensaje no encontrado."));
    }

    // Método para construir el DTO sin incluir el código privado del remitente
    private ContactoResponseDTO convertir(Contacto contacto) {
        ContactoResponseDTO datos = new ContactoResponseDTO();
        datos.setId(contacto.getIdContacto());
        datos.setNombre(contacto.getNombreContacto());
        datos.setCorreo(contacto.getCorreoContacto());
        datos.setTelefono(contacto.getTelefonoContacto());
        datos.setAsunto(contacto.getAsuntoContacto());
        datos.setMensaje(contacto.getMensajeContacto());
        datos.setFecha(contacto.getFechaContacto());
        datos.setEstado("Pendiente");

        RespuestaContacto respuesta = respuestaContactoRepository.findByContacto_IdContacto(contacto.getIdContacto()).orElse(null);

        if (respuesta != null) {
            datos.setEstado("Respondido");
            datos.setRespuesta(respuesta.getMensajeRespuesta());
            datos.setFechaRespuesta(respuesta.getFechaRespuesta());
        }

        return datos;
    }
}
