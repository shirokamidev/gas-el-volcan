package com.gaselvolcan.mslogistica.repository;

import com.gaselvolcan.mslogistica.model.HorarioZonaDespacho;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HorarioZonaDespachoRepository extends JpaRepository<HorarioZonaDespacho, Integer> {
    List<HorarioZonaDespacho> findByIdZonaDespachoOrderByDiaSemanaAscHoraInicioAsc(Integer idZonaDespacho);
}
