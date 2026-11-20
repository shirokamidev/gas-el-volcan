package com.gaselvolcan.msventa.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// Representa el catálogo de estados de los pedidos
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "estado_pedido")
public class EstadoPedido {

    @Id
    @Column(name = "id_estado_pedido")
    private Integer idEstadoPedido;

    @NotBlank(message = "El nombre del estado del pedido es obligatorio")
    @Size(max = 50, message = "El nombre del estado no puede superar 50 caracteres")
    @Column(name = "nombre_estado_pedido", nullable = false, unique = true, length = 50)
    private String nombreEstadoPedido;
}
