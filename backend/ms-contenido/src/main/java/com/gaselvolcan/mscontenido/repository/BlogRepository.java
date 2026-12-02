package com.gaselvolcan.mscontenido.repository;

import com.gaselvolcan.mscontenido.model.Blog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface BlogRepository extends JpaRepository<Blog, Integer> {

    // Obtiene los registros ordenados por su identificador
    List<Blog> findAllByOrderByIdBlogAsc();
}
