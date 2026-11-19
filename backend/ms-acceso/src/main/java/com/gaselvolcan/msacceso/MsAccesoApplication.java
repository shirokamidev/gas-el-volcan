package com.gaselvolcan.msacceso;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Punto de inicio de la aplicación Spring Boot.
@org.springframework.cloud.openfeign.EnableFeignClients
@SpringBootApplication
public class MsAccesoApplication {

    public static void main(String[] args) {
        SpringApplication.run(MsAccesoApplication.class, args);
    }
}
