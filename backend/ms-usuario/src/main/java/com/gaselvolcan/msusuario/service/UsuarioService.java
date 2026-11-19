package com.gaselvolcan.msusuario.service;

import com.gaselvolcan.msusuario.dto.PerfilDTO;
import com.gaselvolcan.msusuario.model.*;
import com.gaselvolcan.msusuario.repository.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

// Gestiona los datos personales, la dirección y las preferencias del usuario.
@Slf4j
@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private DireccionRepository direccionRepository;

    @Autowired
    private UsuarioPreferenciaRepository usuarioPreferenciaRepository;

    // Método para buscar el registro solicitado
    public PerfilDTO buscar(Integer idUsuario) {
        log.info("Operación buscar en Usuario");

        Usuario usuario = usuarioRepository.findById(idUsuario).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        Direccion direccion = direccionRepository.findById(idUsuario).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        UsuarioPreferencia preferencia = usuarioPreferenciaRepository.findById(idUsuario).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        PerfilDTO perfil = new PerfilDTO();
        perfil.setId(idUsuario);
        perfil.setRut(usuario.getRut());
        perfil.setNombre(usuario.getNombreUsuario());
        perfil.setApellidoPaterno(usuario.getApellidoPaterno());
        perfil.setApellidoMaterno(usuario.getApellidoMaterno());
        perfil.setTelefono(usuario.getTelefonoUsuario());
        perfil.setImagenUsuario(usuario.getImagenUsuario());
        perfil.setIdComuna(direccion.getIdComuna());
        perfil.setDireccion(direccion.getDireccionUsuario());
        perfil.setReferencia(direccion.getReferenciaDireccion());
        perfil.setNovedades(preferencia.getRecibirNovedades());

        return perfil;
    }

    // Método para guardar el perfil completo dentro de una transacción local
    @Transactional
    public PerfilDTO guardar(Integer idUsuario, PerfilDTO perfil) {
        log.info("Operación guardar en Usuario");

        Usuario existente = usuarioRepository.findByRut(perfil.getRut()).orElse(null);

        if (existente != null && !existente.getIdUsuario().equals(idUsuario)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "RUT registrado");
        }
        Usuario usuario = usuarioRepository.findById(idUsuario).orElse(null);

        if (usuario == null) {
            usuario = new Usuario();
            usuario.setIdUsuario(idUsuario);
            usuario.setFechaCreacion(LocalDateTime.now());
        }
        usuario.setRut(perfil.getRut());
        usuario.setNombreUsuario(perfil.getNombre());
        usuario.setApellidoPaterno(perfil.getApellidoPaterno());
        usuario.setApellidoMaterno(perfil.getApellidoMaterno());
        usuario.setTelefonoUsuario(perfil.getTelefono());
        usuario.setImagenUsuario(perfil.getImagenUsuario());
        usuario.setFechaActualizacion(LocalDateTime.now());
        usuarioRepository.saveAndFlush(usuario);
        Direccion direccion = new Direccion();
        direccion.setIdUsuario(idUsuario);
        direccion.setIdComuna(perfil.getIdComuna());
        direccion.setDireccionUsuario(perfil.getDireccion());
        direccion.setReferenciaDireccion(perfil.getReferencia());
        direccionRepository.save(direccion);
        UsuarioPreferencia preferencia = new UsuarioPreferencia();
        preferencia.setIdUsuario(idUsuario);
        preferencia.setRecibirNovedades(perfil.getNovedades());
        usuarioPreferenciaRepository.save(preferencia);

        return perfil;
    }

    // Método para eliminar el registro solicitado
    @Transactional
    public void eliminar(Integer idUsuario) {
        log.info("Operación eliminar en Usuario");

        // Eliminamos las preferencias y la dirección antes de eliminar el usuario
        usuarioPreferenciaRepository.deleteById(idUsuario);
        direccionRepository.deleteById(idUsuario);
        direccionRepository.flush();

        usuarioRepository.deleteById(idUsuario);
    }
}
