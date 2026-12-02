package com.gaselvolcan.mscontenido;

import org.springframework.boot.SpringApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Punto de inicio de la aplicación Spring Boot.
@EnableFeignClients
@SpringBootApplication
public class MsContenidoApplication {

    public static void main(String[] args) {
        SpringApplication.run(MsContenidoApplication.class, args);
    }
}
