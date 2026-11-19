package com.gaselvolcan.msacceso.service;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;

// Servicio para gestionar las operaciones de claves
@Service
public class ClavesService {

    // Método para proteger la contraseña mediante BCrypt antes de guardarla en la base de datos
    public String proteger(String clave) {
        if (clave == null || clave.getBytes(StandardCharsets.UTF_8).length > 72) {
            throw new IllegalArgumentException("La contraseña no puede superar 72 bytes");
        }

        return BCrypt.hashpw(clave, BCrypt.gensalt(12));
    }

    // Método para comprobar la contraseña ingresada contra el hash de BCrypt almacenado
    public boolean verificar(String clave, String guardada) {
        if (clave == null || clave.getBytes(StandardCharsets.UTF_8).length > 72 || guardada == null) {
            return false;
        }

        try {
            return BCrypt.checkpw(clave, guardada);
        } catch (IllegalArgumentException excepcion) {
            return false;
        }
    }

}
