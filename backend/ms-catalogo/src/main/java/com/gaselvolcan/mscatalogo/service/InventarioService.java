package com.gaselvolcan.mscatalogo.service;

import com.gaselvolcan.mscatalogo.dto.ProductoCantidadDTO;
import com.gaselvolcan.mscatalogo.dto.ReservaProductoDTO;
import com.gaselvolcan.mscatalogo.model.*;
import com.gaselvolcan.mscatalogo.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.*;

// Servicio para gestionar las operaciones de inventario
@Slf4j
@Service
public class InventarioService {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private OfertaRepository ofertaRepository;

    // Método para reservar el stock de los productos solicitados
    @Transactional
    public List<ReservaProductoDTO> reservar(List<ProductoCantidadDTO> productosSolicitados) {
        log.info("Operación reservar en Inventario");

        if (productosSolicitados == null || productosSolicitados.isEmpty() || productosSolicitados.size() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        Map<Integer, Integer> cantidades = new TreeMap<>();

        for (ProductoCantidadDTO item : productosSolicitados) {
            if (item == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            Integer idProducto = item.getId();
            Integer cantidad = item.getCantidad();
            if (idProducto == null
                    || idProducto < 1
                    || cantidad == null
                    || cantidad < 1
                    || cantidad > 1000
                    || cantidades.containsKey(idProducto)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            cantidades.put(idProducto, cantidad);
        }
        List<ReservaProductoDTO> resultado = new ArrayList<>();
        List<Oferta> descuentos = ofertaRepository.findAll();

        for (Map.Entry<Integer, Integer> item : cantidades.entrySet()) {
            Producto producto = productoRepository.bloquear(item.getKey()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
            int cantidad = item.getValue().intValue();
            if (producto.getStock()<cantidad) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Stock insuficiente");
            }
            int precio = producto.getPrecioResidencial();
            for (Oferta oferta : descuentos) {
                if (oferta.getIdProducto().equals(producto.getIdProducto())) {
                    precio = (int)Math.round(precio*(100-oferta.getPorcentajeDescuento())/100.0);
                }
            }
            producto.setStock(producto.getStock()-cantidad);
            producto.setFechaActualizacion(LocalDateTime.now());
            productoRepository.save(producto);
            ReservaProductoDTO respuestaDTO = new ReservaProductoDTO();
            respuestaDTO.setId(producto.getIdProducto());
            respuestaDTO.setCodigo(producto.getCodigoProducto());
            respuestaDTO.setNombre(producto.getNombreProducto());
            respuestaDTO.setCantidad(cantidad);
            respuestaDTO.setPrecio(precio);
            resultado.add(respuestaDTO);
        }

        return resultado;
    }

    // Método para devolver el stock de los productos solicitados
    @Transactional
    public void devolver(List<ProductoCantidadDTO> productosSolicitados) {
        log.info("Operación devolver en Inventario");

        for (ProductoCantidadDTO item : productosSolicitados) {
            Producto producto = productoRepository.bloquear(item.getId()).orElseThrow();
            producto.setStock(Math.addExact(producto.getStock(), item.getCantidad().intValue()));
            producto.setFechaActualizacion(LocalDateTime.now());
            productoRepository.save(producto);
        }
    }
}
