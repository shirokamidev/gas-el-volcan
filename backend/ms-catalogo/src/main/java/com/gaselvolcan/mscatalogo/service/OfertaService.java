package com.gaselvolcan.mscatalogo.service;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.model.Oferta;
import com.gaselvolcan.mscatalogo.repository.OfertaRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

// Servicio para gestionar las operaciones de oferta
@Slf4j
@Service
public class OfertaService {

    @Autowired
    private OfertaRepository ofertaRepository;

    // Método para obtener todos los registros de oferta de la base de datos
    public List<Oferta> listar() {
        log.info("Operación listar en Oferta");

        return ofertaRepository.findAll();
    }

    // Método para buscar un registro de oferta por su ID
    public Oferta buscar(Integer idOferta) {
        log.info("Operación buscar en Oferta");

        return ofertaRepository.findById(idOferta).orElse(null);
    }

    // Método para buscar un registro de oferta y construir el DTO de respuesta
    public OfertaDTO buscarDTO(Integer idOferta) {
        log.info("Operación buscarDTO en Oferta");

        Oferta registroEncontrado = buscar(idOferta);

        if (registroEncontrado != null) {
            return convertir(registroEncontrado);
        } else {
            return null;
        }
    }

    // Método para convertir el modelo persistido en un DTO para la respuesta HTTP
    public OfertaDTO convertir(Oferta modelo) {
        OfertaDTO respuestaDTO = new OfertaDTO();
        respuestaDTO.setId(modelo.getIdOferta());
        respuestaDTO.setFechaCreacion(modelo.getFechaCreacion());
        respuestaDTO.setFechaActualizacion(modelo.getFechaActualizacion());
        respuestaDTO.setProductoId(modelo.getIdProducto());
        respuestaDTO.setPorcentaje(modelo.getPorcentajeDescuento());

        return respuestaDTO;
    }

    // Método para transformar los registros del repositorio de ofertas sin exponer entidades JPA
    public List<OfertaDTO> listarDTO() {
        log.info("Operación listarDTO en Oferta");

        List<OfertaDTO> datos = new ArrayList<>();

        for (Oferta modelo : listar()) {
            datos.add(convertir(modelo));
        }

        return datos;
    }
}
