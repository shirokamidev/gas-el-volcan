package com.gaselvolcan.mspago.repository;

import com.gaselvolcan.mspago.model.Pago;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface PagoRepository extends JpaRepository<Pago, Integer> {

    Optional<Pago> findByIdPedido(Integer pedidoId);
}
