package com.gaselvolcan.mspago.service;

import com.gaselvolcan.mspago.dto.*;
import com.gaselvolcan.mspago.model.*;
import com.gaselvolcan.mspago.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

// Gestiona los medios de pago y comprobantes internos de compra.
@Slf4j
@Service
public class PagoService {

    @Autowired
    private MetodoPagoRepository metodoPagoRepository;

    @Autowired
    private PagoRepository pagoRepository;

    @Autowired
    private ComprobantePagoRepository comprobantePagoRepository;

    // Método para obtener los medios de pago disponibles
    public List<MetodoPagoDTO> listarMetodos() {
        log.info("Operación listarMetodos en Pago");

        List<MetodoPagoDTO> datos = new ArrayList<>();

        for (MetodoPago metodo : metodoPagoRepository.findAll()) {
            MetodoPagoDTO respuestaDTO = new MetodoPagoDTO();
            respuestaDTO.setId(metodo.getIdMetodoPago());
            respuestaDTO.setNombre(metodo.getNombreMetodoPago());
            datos.add(respuestaDTO);
        }

        return datos;
    }

    // Método para buscar el registro solicitado
    public PagoResponseDTO buscar(Integer idPedido) {
        log.info("Operación buscar en Pago");

        Pago pago = pagoRepository.findByIdPedido(idPedido).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        MetodoPago metodo = metodoPagoRepository.findById(pago.getIdMetodoPago()).orElseThrow();
        ComprobantePago comprobante = comprobantePagoRepository.findByIdPago(pago.getIdPago()).orElseThrow();
        PagoResponseDTO respuestaDTO = new PagoResponseDTO();
        respuestaDTO.setPedidoId(idPedido);
        respuestaDTO.setMedioPago(metodo.getNombreMetodoPago());
        respuestaDTO.setMonto(pago.getMontoPago());
        respuestaDTO.setEstado(pago.getEstadoPago());
        respuestaDTO.setNumeroComprobante(comprobante.getNumeroComprobantePago());

        return respuestaDTO;
    }

    // Método para registrar un pago pendiente, sin procesar dinero ni emitir una boleta tributaria
    @Transactional
    public PagoResponseDTO registrar(PagoRequestDTO datos) {
        log.info("Operación registrar en Pago");

        if (datos.getPedidoId() == null
                || datos.getPedidoId() < 1
                || datos.getMonto() == null
                || datos.getMonto().signum() < 0
                || datos.getMonto().compareTo(new BigDecimal("999999999999")) > 0
                || datos.getNumero() == null
                || datos.getNumero().length() > 40
                || datos.getMedioPago() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        MetodoPago metodo = metodoPagoRepository.findByNombreMetodoPago(datos.getMedioPago()).orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Medio de pago inválido"));
        Pago pago = pagoRepository.findByIdPedido(datos.getPedidoId()).orElse(null);

        if (pago != null) {
            PagoResponseDTO existente = buscar(datos.getPedidoId());
            if (!existente.getNumeroComprobante().equals(datos.getNumero())
                    || !existente.getMedioPago().equals(datos.getMedioPago())
                    || existente.getMonto().compareTo(datos.getMonto()) != 0) {
                throw new ResponseStatusException(HttpStatus.CONFLICT);
            }
            return existente;
        }
        pago = new Pago();
        pago.setIdPedido(datos.getPedidoId());
        pago.setIdMetodoPago(metodo.getIdMetodoPago());
        pago.setMontoPago(datos.getMonto());
        pago.setEstadoPago("PENDIENTE");
        pago.setFechaCreacion(LocalDateTime.now());
        pago.setFechaActualizacion(LocalDateTime.now());
        pagoRepository.saveAndFlush(pago);
        ComprobantePago comprobante = new ComprobantePago();
        comprobante.setIdPago(pago.getIdPago());
        comprobante.setNumeroComprobantePago(datos.getNumero());
        comprobante.setFechaCreacion(LocalDateTime.now());
        comprobantePagoRepository.saveAndFlush(comprobante);

        return buscar(datos.getPedidoId());
    }

    // Método para retirar el registro de una compra que no pudo confirmarse
    @Transactional
    public void eliminar(Integer idPedido, String numero) {
        log.info("Operación eliminar en Pago");

        Pago pago = pagoRepository.findByIdPedido(idPedido).orElse(null);

        if (pago != null) {
            ComprobantePago comprobante = comprobantePagoRepository.findByIdPago(pago.getIdPago()).orElseThrow();
            if (comprobante.getNumeroComprobantePago().equals(numero)) {
                comprobantePagoRepository.delete(comprobante);
                comprobantePagoRepository.flush();
                pagoRepository.delete(pago);
            }
        }
    }
}
