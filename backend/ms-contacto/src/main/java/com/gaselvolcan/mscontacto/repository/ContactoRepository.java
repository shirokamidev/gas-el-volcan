package com.gaselvolcan.mscontacto.repository;

import com.gaselvolcan.mscontacto.model.Contacto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface ContactoRepository extends JpaRepository<Contacto, Integer> {

    List<Contacto> findAllByOrderByIdContactoDesc();

    Optional<Contacto> findByCodigoSeguimiento(String codigoSeguimiento);
}
