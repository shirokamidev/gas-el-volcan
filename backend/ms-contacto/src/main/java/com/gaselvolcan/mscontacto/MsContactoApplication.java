package com.gaselvolcan.mscontacto;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

// Punto de inicio de la aplicación Spring Boot.
@SpringBootApplication
@EnableFeignClients
public class MsContactoApplication {

    public static void main(String[] args) {
        SpringApplication.run(MsContactoApplication.class, args);
    }
}
