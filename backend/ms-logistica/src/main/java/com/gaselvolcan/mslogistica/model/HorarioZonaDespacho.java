package com.gaselvolcan.mslogistica.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalTime;

@Data
@Entity
@Table(name = "horario_zona_despacho")
public class HorarioZonaDespacho {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_horario_zona_despacho")
    private Integer idHorarioZonaDespacho;

    @Column(name = "id_zona_despacho", nullable = false)
    private Integer idZonaDespacho;

    @Column(name = "dia_semana", nullable = false)
    private Integer diaSemana;

    @Column(name = "hora_inicio", nullable = false)
    private LocalTime horaInicio;

    @Column(name = "hora_termino", nullable = false)
    private LocalTime horaTermino;
}
