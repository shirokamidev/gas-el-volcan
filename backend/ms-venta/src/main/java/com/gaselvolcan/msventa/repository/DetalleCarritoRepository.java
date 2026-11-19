package com.gaselvolcan.msventa.repository;

import com.gaselvolcan.msventa.model.DetalleCarrito;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface DetalleCarritoRepository extends JpaRepository<DetalleCarrito, Integer> {

    List<DetalleCarrito> findByIdCarrito(Integer carritoId);
    void deleteByIdCarrito(Integer carritoId);
}
