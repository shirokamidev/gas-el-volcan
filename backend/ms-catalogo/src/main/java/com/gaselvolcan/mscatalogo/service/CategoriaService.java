package com.gaselvolcan.mscatalogo.service;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.model.Categoria;
import com.gaselvolcan.mscatalogo.repository.CategoriaRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

// Servicio para gestionar las operaciones de categoria
@Slf4j
@Service
public class CategoriaService {

    @Autowired
    private CategoriaRepository categoriaRepository;

    // Método para obtener todos los registros de categoría de la base de datos
    public List<Categoria> listar() {
        log.info("Operación listar en Categoria");

        return categoriaRepository.findAll();
    }

    // Método para buscar un registro de categoría por su ID
    public Categoria buscar(Integer idCategoria) {
        log.info("Operación buscar en Categoria");

        return categoriaRepository.findById(idCategoria).orElse(null);
    }

    // Método para registrar una nueva categoría con sus fechas de control
    @Transactional
    public CategoriaDTO agregar(CategoriaDTO datosRegistro) {
        log.info("Operación agregar en Categoria");

        Categoria nuevoRegistro = entidad(datosRegistro);
        nuevoRegistro.setIdCategoria(null);
        nuevoRegistro.setFechaCreacion(LocalDateTime.now());
        nuevoRegistro.setFechaActualizacion(LocalDateTime.now());
        Categoria registroGuardado = categoriaRepository.save(nuevoRegistro);

        return convertir(registroGuardado);
    }

    // Método para actualizar un registro existente sin modificar su fecha de creación
    @Transactional
    public CategoriaDTO actualizar(Integer idCategoria, CategoriaDTO datosActualizacion) {
        log.info("Operación actualizar en Categoria");

        Categoria registroEncontrado = buscar(idCategoria);

        if (registroEncontrado != null) {
            // Conservamos el identificador para mantener la relación con los productos
            registroEncontrado.setNombreCategoria(datosActualizacion.getLabel());
            registroEncontrado.setFechaActualizacion(LocalDateTime.now());
            Categoria registroActualizado = categoriaRepository.save(registroEncontrado);
            return convertir(registroActualizado);
        } else {
            return null;
        }
    }

    // Método para eliminar un registro de categoría existente
    @Transactional
    public boolean eliminar(Integer idCategoria) {
        log.info("Operación eliminar en Categoria");

        Categoria registroEncontrado = buscar(idCategoria);

        if (registroEncontrado != null) {
            categoriaRepository.delete(registroEncontrado);
            return true;
        } else {
            return false;
        }
    }

    // Método para buscar un registro de categoría y construir el DTO de respuesta
    public CategoriaDTO buscarDTO(Integer idCategoria) {
        log.info("Operación buscarDTO en Categoria");

        Categoria registroEncontrado = buscar(idCategoria);

        if (registroEncontrado != null) {
            return convertir(registroEncontrado);
        } else {
            return null;
        }
    }

    // Método para convertir el modelo persistido en un DTO para la respuesta HTTP
    public CategoriaDTO convertir(Categoria modelo) {
        CategoriaDTO respuestaDTO = new CategoriaDTO();
        respuestaDTO.setId(modelo.getIdCategoria());
        respuestaDTO.setFechaCreacion(modelo.getFechaCreacion());
        respuestaDTO.setFechaActualizacion(modelo.getFechaActualizacion());
        respuestaDTO.setValor(String.valueOf(modelo.getIdCategoria()));
        respuestaDTO.setLabel(modelo.getNombreCategoria());

        return respuestaDTO;
    }

    // Método para transformar los registros del repositorio de categorías sin exponer entidades JPA
    public List<CategoriaDTO> listarDTO() {
        log.info("Operación listarDTO en Categoria");

        List<CategoriaDTO> datos = new ArrayList<>();

        for (Categoria modelo : listar()) {
            datos.add(convertir(modelo));
        }

        return datos;
    }

    // Método para convertir la solicitud validada al modelo que se guarda en la base de datos
    public Categoria entidad(CategoriaDTO respuestaDTO) {
        Categoria modelo = new Categoria();
        modelo.setIdCategoria(respuestaDTO.getId());
        modelo.setNombreCategoria(respuestaDTO.getLabel());

        return modelo;
    }
}
