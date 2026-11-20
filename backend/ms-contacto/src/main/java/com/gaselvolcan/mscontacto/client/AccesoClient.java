package com.gaselvolcan.mscontacto.client;

import com.gaselvolcan.mscontacto.dto.SesionDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

// Define la comunicación con el microservicio de acceso.
@FeignClient(name = "ms-acceso")
public interface AccesoClient {

    // Consulta la identidad y el rol de una sesión activa.
    @GetMapping("/api/v1/accesos/sesion")
    SesionDTO sesion(@RequestHeader("Cookie") String sesion);
}
