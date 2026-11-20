package com.gaselvolcan.mscatalogo.client;

import com.gaselvolcan.mscatalogo.dto.SesionDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

// Define la comunicación HTTP con acceso.
@FeignClient(name = "ms-acceso")
public interface AccesoClient {

    // Consulta la sesión en el microservicio de acceso.
    @GetMapping("/api/v1/accesos/sesion")
    SesionDTO sesion(@RequestHeader("Cookie") String sesion);

    // Comprueba los permisos de administración.
    @GetMapping("/api/v1/accesos/administrador")
    void comprobarAdministrador(@RequestHeader("Cookie") String sesion);
}
