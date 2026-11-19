package com.gaselvolcan.msacceso.client;

import com.gaselvolcan.msacceso.dto.ComunaRegionDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

// Consulta la región de una comuna registrada.
@FeignClient(name = "ms-logistica")
public interface LogisticaClient {

    // Consulta la comuna registrada mediante el microservicio de destino
    @GetMapping("/api/v1/logistica/comunas/{idComuna}")
    ComunaRegionDTO buscarPorId(@PathVariable("idComuna") Integer idComuna);

    // Busca una comuna por el nombre ingresado en el formulario
    @GetMapping("/api/v1/logistica/comunas")
    ComunaRegionDTO buscarPorNombre(@RequestParam("nombreComuna") String nombreComuna);
}
