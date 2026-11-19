package com.gaselvolcan.mscatalogo.service;

import com.gaselvolcan.mscatalogo.dto.*;
import com.gaselvolcan.mscatalogo.model.Producto;
import com.gaselvolcan.mscatalogo.repository.OfertaRepository;
import com.gaselvolcan.mscatalogo.repository.CategoriaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.gaselvolcan.mscatalogo.repository.ProductoRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

// Servicio para gestionar las operaciones de producto
@Slf4j
@Service
public class ProductoService {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private OfertaRepository ofertaRepository;

    @Autowired
    private CategoriaRepository categoriaRepository;

    // Método para obtener todos los registros de producto de la base de datos
    public List<Producto> listar() {
        log.info("Operación listar en Producto");

        return productoRepository.findAll();
    }

    // Método para buscar un registro de producto por su ID
    public Producto buscar(Integer idProducto) {
        log.info("Operación buscar en Producto");

        return productoRepository.findById(idProducto).orElse(null);
    }

    // Método para registrar un nuevo producto con sus fechas de control
    @Transactional
    public ProductoDTO agregar(ProductoDTO datosRegistro) {
        log.info("Operación agregar en Producto");

        completarDatosOpcionales(datosRegistro);
        Producto nuevoRegistro = entidad(datosRegistro);
        nuevoRegistro.setIdProducto(null);
        nuevoRegistro.setFechaCreacion(LocalDateTime.now());
        nuevoRegistro.setFechaActualizacion(LocalDateTime.now());
        Producto registroGuardado = productoRepository.save(nuevoRegistro);

        return convertir(registroGuardado);
    }

    // Método para actualizar un registro existente sin modificar su fecha de creación
    @Transactional
    public ProductoDTO actualizar(Integer idProducto, ProductoDTO datosActualizacion) {
        log.info("Operación actualizar en Producto");

        Producto registroEncontrado = buscar(idProducto);

        if (registroEncontrado != null) {
            completarDatosOpcionales(datosActualizacion);
            registroEncontrado.setCodigoProducto(datosActualizacion.getCodigo());
            registroEncontrado.setNombreProducto(datosActualizacion.getNombre());
            registroEncontrado.setIdCategoria(buscarCategoria(datosActualizacion.getCategoria()));
            registroEncontrado.setDescripcionProducto(datosActualizacion.getDescripcion());
            registroEncontrado.setPrecioResidencial(datosActualizacion.getPrecioResidencial());
            registroEncontrado.setPrecioComercial(datosActualizacion.getPrecioComercial());
            registroEncontrado.setStock(datosActualizacion.getStock());
            registroEncontrado.setStockCritico(datosActualizacion.getStockCritico());
            registroEncontrado.setImagenProducto(datosActualizacion.getImagen());
            registroEncontrado.setFechaActualizacion(LocalDateTime.now());
            Producto registroActualizado = productoRepository.save(registroEncontrado);
            return convertir(registroActualizado);
        } else {
            return null;
        }
    }

    // Método para eliminar un registro de producto existente
    @Transactional
    public boolean eliminar(Integer idProducto) {
        log.info("Operación eliminar en Producto");

        Producto registroEncontrado = buscar(idProducto);

        if (registroEncontrado != null) {
            // Eliminamos la oferta asociada antes de eliminar el producto
            ofertaRepository.deleteByIdProducto(idProducto);
            ofertaRepository.flush();

            productoRepository.delete(registroEncontrado);
            return true;
        } else {
            return false;
        }
    }

    // Método para buscar un registro de producto y construir el DTO de respuesta
    public ProductoDTO buscarDTO(Integer idProducto) {
        log.info("Operación buscarDTO en Producto");

        Producto registroEncontrado = buscar(idProducto);

        if (registroEncontrado != null) {
            return convertir(registroEncontrado);
        } else {
            return null;
        }
    }

    // Método para convertir el modelo persistido en un DTO para la respuesta HTTP
    public ProductoDTO convertir(Producto modelo) {
        ProductoDTO respuestaDTO = new ProductoDTO();
        respuestaDTO.setId(modelo.getIdProducto());
        respuestaDTO.setFechaCreacion(modelo.getFechaCreacion());
        respuestaDTO.setFechaActualizacion(modelo.getFechaActualizacion());
        respuestaDTO.setCodigo(modelo.getCodigoProducto());
        respuestaDTO.setNombre(modelo.getNombreProducto());
        respuestaDTO.setCategoria(String.valueOf(modelo.getIdCategoria()));
        respuestaDTO.setDescripcion(modelo.getDescripcionProducto());
        respuestaDTO.setPrecioResidencial(modelo.getPrecioResidencial());
        respuestaDTO.setPrecioComercial(modelo.getPrecioComercial());
        respuestaDTO.setStock(modelo.getStock());
        respuestaDTO.setStockCritico(modelo.getStockCritico());
        respuestaDTO.setImagen(modelo.getImagenProducto());

        return respuestaDTO;
    }

    // Método para transformar los registros del repositorio de productos sin exponer entidades JPA
    public List<ProductoDTO> listarDTO() {
        log.info("Operación listarDTO en Producto");

        List<ProductoDTO> datos = new ArrayList<>();

        for (Producto modelo : listar()) {
            datos.add(convertir(modelo));
        }

        return datos;
    }

    // Método para convertir la solicitud validada al modelo que se guarda en la base de datos
    public Producto entidad(ProductoDTO respuestaDTO) {
        Producto modelo = new Producto();
        modelo.setIdProducto(respuestaDTO.getId());
        modelo.setCodigoProducto(respuestaDTO.getCodigo());
        modelo.setNombreProducto(respuestaDTO.getNombre());
        modelo.setIdCategoria(buscarCategoria(respuestaDTO.getCategoria()));
        modelo.setDescripcionProducto(respuestaDTO.getDescripcion());
        modelo.setPrecioResidencial(respuestaDTO.getPrecioResidencial());
        modelo.setPrecioComercial(respuestaDTO.getPrecioComercial());
        modelo.setStock(respuestaDTO.getStock());
        modelo.setStockCritico(respuestaDTO.getStockCritico());
        modelo.setImagenProducto(respuestaDTO.getImagen());

        return modelo;
    }
    // Método para completar los campos opcionales del producto
    private void completarDatosOpcionales(ProductoDTO producto) {
        if (producto.getDescripcion() == null) {
            producto.setDescripcion("");
        }
        if (producto.getStock() == null) {
            producto.setStock(0);
        }
        if (producto.getStockCritico() == null) {
            producto.setStockCritico(0);
        }
        if (producto.getImagen() == null || producto.getImagen().isBlank()) {
            producto.setImagen("/images/productos/sin-imagen.svg");
        }
    }

    // Método para buscar la categoría seleccionada
    private Integer buscarCategoria(String categoria) {
        try {
            Integer idCategoria = Integer.valueOf(categoria);

            if (categoriaRepository.existsById(idCategoria)) {
                return idCategoria;
            }
        } catch (NumberFormatException excepcion) {
            log.warn("Identificador de categoría inválido");
        }

        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Categoría no encontrada");
    }
}
