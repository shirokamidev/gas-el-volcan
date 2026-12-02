package com.gaselvolcan.mscontenido.repository;

import com.gaselvolcan.mscontenido.model.TipoBloque;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface TipoBloqueRepository extends JpaRepository<TipoBloque, Integer> {

    // Busca el tipo de bloque por su nombre
    Optional<TipoBloque> findByNombreTipoBloque(String nombreTipoBloque);
}
