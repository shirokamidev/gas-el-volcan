package com.gaselvolcan.msventa.repository;

import com.gaselvolcan.msventa.model.EstadoPedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EstadoPedidoRepository extends JpaRepository<EstadoPedido, Integer> {

    // Obtiene los estados en el orden del despacho
    List<EstadoPedido> findAllByOrderByIdEstadoPedidoAsc();
}
