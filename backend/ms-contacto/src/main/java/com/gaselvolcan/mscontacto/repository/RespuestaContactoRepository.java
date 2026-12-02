package com.gaselvolcan.mscontacto.repository;

import com.gaselvolcan.mscontacto.model.RespuestaContacto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// Permite guardar y recuperar la respuesta de cada consulta.
@Repository
public interface RespuestaContactoRepository extends JpaRepository<RespuestaContacto, Integer> {

    Optional<RespuestaContacto> findByContacto_IdContacto(Integer contactoId);
}
