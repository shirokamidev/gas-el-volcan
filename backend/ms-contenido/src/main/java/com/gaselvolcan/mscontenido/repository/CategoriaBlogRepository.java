package com.gaselvolcan.mscontenido.repository;

import com.gaselvolcan.mscontenido.model.CategoriaBlog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface CategoriaBlogRepository extends JpaRepository<CategoriaBlog, Integer> {

}
