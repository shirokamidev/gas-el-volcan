package com.gaselvolcan.mscatalogo.service;

import com.gaselvolcan.mscatalogo.client.AccesoClient;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

// Servicio para gestionar las operaciones de permiso
@Slf4j
@Service
public class PermisoService {

    @Autowired
    private AccesoClient accesoClient;

    // Método para obtener el identificador de la cuenta autenticada
    public Integer usuarioAutenticado(String sesion) {
        if (sesion == null || sesion.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        Integer idUsuario = accesoClient.sesion(sesion).getId();
        if (idUsuario == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return idUsuario;
    }

    // Método para comprobar la sesión y el permiso antes de modificar registros
    public void administrador(String sesion) {
        if (sesion == null || sesion.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        accesoClient.comprobarAdministrador(sesion);
    }
}
