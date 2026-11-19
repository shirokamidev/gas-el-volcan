package com.gaselvolcan.msusuario.repository;

import com.gaselvolcan.msusuario.model.Direccion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface DireccionRepository extends JpaRepository<Direccion, Integer> {

}
