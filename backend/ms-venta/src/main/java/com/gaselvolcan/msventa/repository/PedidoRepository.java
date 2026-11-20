package com.gaselvolcan.msventa.repository;

import com.gaselvolcan.msventa.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.*;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface PedidoRepository extends JpaRepository<Pedido, Integer> {

    Optional<Pedido> findByNumeroPedido(String numeroPedido);
    List<Pedido> findByIdUsuarioOrderByIdPedidoDesc(Integer usuarioId);
    // Obtiene los registros ordenados por su identificador
    List<Pedido> findAllByOrderByIdPedidoDesc();
}
