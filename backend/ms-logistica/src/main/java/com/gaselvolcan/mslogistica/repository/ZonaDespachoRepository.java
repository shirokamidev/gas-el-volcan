package com.gaselvolcan.mslogistica.repository;

import com.gaselvolcan.mslogistica.model.ZonaDespacho;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface ZonaDespachoRepository extends JpaRepository<ZonaDespacho, Integer> {
}
