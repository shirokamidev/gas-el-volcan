package com.gaselvolcan.mscatalogo.repository;

import com.gaselvolcan.mscatalogo.model.Oferta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface OfertaRepository extends JpaRepository<Oferta, Integer> {

    void deleteByIdProducto(Integer productoId);
}
