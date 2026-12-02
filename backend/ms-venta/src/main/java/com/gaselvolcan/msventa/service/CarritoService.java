package com.gaselvolcan.msventa.service;

import com.gaselvolcan.msventa.client.CatalogoClient;
import com.gaselvolcan.msventa.dto.*;
import com.gaselvolcan.msventa.model.*;
import com.gaselvolcan.msventa.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.security.*;
import java.time.LocalDateTime;
import java.util.*;

// Servicio para gestionar las operaciones de carrito
@Slf4j
@Service
public class CarritoService {

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private DetalleCarritoRepository detalleCarritoRepository;

    @Autowired
    private CatalogoClient catalogoClient;

    private final SecureRandom aleatorio = new SecureRandom();

    // Método para generar un identificador de carrito
    public String identificador(String existente) {
        if (existente != null && existente.matches("[A-Za-z0-9_-]{43}")) {
            return existente;
        }
        byte[] bytes = new byte[32];
        aleatorio.nextBytes(bytes);

        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    // Método para proteger el identificador del carrito antes de almacenarlo
    private String huella(String identificadorCarrito) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(identificadorCarrito.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        } catch (GeneralSecurityException excepcion) {
            throw new IllegalStateException(excepcion);
        }
    }

    // Método para obtener todos los registros de carrito de la base de datos
    public List<DetalleCarritoDTO> listar(String identificadorCarrito) {
        log.info("Operación listar en Carrito");

        List<DetalleCarritoDTO> datos = new ArrayList<>();

        Carrito carrito = carritoRepository.findByIdentificadorCarrito(huella(identificadorCarrito)).orElse(null);

        if (carrito == null) {
            return datos;
        }

        for (DetalleCarrito detalleCarrito : detalleCarritoRepository.findByIdCarrito(carrito.getIdCarrito())) {
            DetalleCarritoDTO respuestaDTO = new DetalleCarritoDTO();
            respuestaDTO.setId(detalleCarrito.getIdProducto());
            respuestaDTO.setCantidad(detalleCarrito.getCantidad());
            datos.add(respuestaDTO);
        }

        return datos;
    }

    // Método para guardar los datos del registro
    @Transactional
    public List<DetalleCarritoDTO> guardar(String identificadorCarrito, List<DetalleCarritoDTO> items) {
        log.info("Operación guardar en Carrito");

        if (items == null || items.size() > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        String identificadorProtegido = huella(identificadorCarrito);
        Set<Integer> productos = new HashSet<>();

        for (DetalleCarritoDTO item : items) {
            if (item == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            Integer producto = item.getId();
            Integer cantidad = item.getCantidad();
            if (producto == null
                    || producto < 1
                    || cantidad == null
                    || cantidad < 1
                    || cantidad > 1000
                    || !productos.add(producto)) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
            }
            ProductoDTO encontrado = catalogoClient.producto(producto);
            if (encontrado.getStock() < cantidad) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Stock insuficiente");
            }
        }
        Carrito carrito = carritoRepository.findByIdentificadorCarrito(identificadorProtegido).orElse(null);

        if (carrito == null) {
            carrito = new Carrito();
            carrito.setIdentificadorCarrito(identificadorProtegido);
            carrito.setFechaCreacion(LocalDateTime.now());
        }
        carrito.setFechaActualizacion(LocalDateTime.now());
        carrito = carritoRepository.save(carrito);
        detalleCarritoRepository.deleteByIdCarrito(carrito.getIdCarrito());
        detalleCarritoRepository.flush();

        for (DetalleCarritoDTO item : items) {
            DetalleCarrito detalle = new DetalleCarrito();
            detalle.setIdCarrito(carrito.getIdCarrito());
            detalle.setIdProducto(item.getId());
            detalle.setCantidad(item.getCantidad().intValue());
            detalleCarritoRepository.save(detalle);
        }

        return listar(identificadorCarrito);
    }
}
