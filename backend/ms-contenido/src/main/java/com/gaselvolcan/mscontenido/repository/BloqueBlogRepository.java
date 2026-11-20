package com.gaselvolcan.mscontenido.repository;

import com.gaselvolcan.mscontenido.model.BloqueBlog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BloqueBlogRepository extends JpaRepository<BloqueBlog, Integer> {
    // Obtiene los bloques de una publicación en el orden correspondiente
    List<BloqueBlog> findByIdBlogOrderByOrdenBloqueAsc(Integer idBlog);
}
