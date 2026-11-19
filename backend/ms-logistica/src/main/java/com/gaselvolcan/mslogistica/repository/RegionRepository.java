package com.gaselvolcan.mslogistica.repository;

import com.gaselvolcan.mslogistica.model.Region;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

// Usamos JPA para manejar las consultas a la base de datos sin escribir SQL manualmente
@Repository
public interface RegionRepository extends JpaRepository<Region, Integer> {
    Optional<Region> findByNombreRegionIgnoreCase(String nombreRegion);
}
