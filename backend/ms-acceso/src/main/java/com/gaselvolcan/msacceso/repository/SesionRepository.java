package com.gaselvolcan.msacceso.repository;

import com.gaselvolcan.msacceso.model.Sesion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface SesionRepository extends JpaRepository<Sesion, Integer> {

    Optional<Sesion> findByIdentificadorSesion(String identificadorSesion);

    @Transactional
    void deleteByIdCuenta(Integer usuarioId);

    @Transactional
    void deleteByFechaExpiracionLessThan(LocalDateTime vence);
}
