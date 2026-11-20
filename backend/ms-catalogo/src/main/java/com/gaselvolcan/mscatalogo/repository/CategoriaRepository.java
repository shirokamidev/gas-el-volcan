package com.gaselvolcan.mscatalogo.repository;

import com.gaselvolcan.mscatalogo.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface CategoriaRepository extends JpaRepository<Categoria, Integer> {
}
