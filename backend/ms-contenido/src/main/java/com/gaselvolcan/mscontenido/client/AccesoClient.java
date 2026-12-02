package com.gaselvolcan.mscontenido.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;

@FeignClient(name = "ms-acceso")
public interface AccesoClient {
    @GetMapping("/api/v1/accesos/administrador")
    void comprobarAdministrador(@RequestHeader("Cookie") String sesion);
}
