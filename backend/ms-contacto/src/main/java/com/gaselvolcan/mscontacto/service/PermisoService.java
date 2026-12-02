package com.gaselvolcan.mscontacto.service;

import com.gaselvolcan.mscontacto.client.AccesoClient;
import com.gaselvolcan.mscontacto.dto.SesionDTO;
import feign.FeignException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

// Comprueba el permiso administrativo mediante el microservicio de acceso.
@Slf4j
@Service
public class PermisoService {

    @Autowired
    private AccesoClient accesoClient;

    // Método para consultar el usuario de una sesión activa
    public SesionDTO usuario(String sesion) {
        if (sesion == null || sesion.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Debes iniciar sesión.");
        }

        SesionDTO usuario;
        try {
            usuario = accesoClient.sesion(sesion);
        } catch (FeignException excepcion) {
            if (excepcion.status() == 401) {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "La sesión no está activa.");
            }
            if (excepcion.status() == 403) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Acceso no autorizado.");
            }
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "No se pudo verificar la sesión.");
        }

        if (usuario == null || usuario.getId() == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "La sesión no está activa.");
        }

        return usuario;
    }

    // Método para comprobar los permisos del administrador
    public Integer administrador(String sesion) {
        SesionDTO usuario = usuario(sesion);

        if (!"administrador".equals(usuario.getRol())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Acceso exclusivo de administración.");
        }

        return usuario.getId();
    }
}
