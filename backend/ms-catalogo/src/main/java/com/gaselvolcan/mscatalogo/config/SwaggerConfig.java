package com.gaselvolcan.mscatalogo.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// Personaliza la documentación de la API del microservicio.
@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Gas El Volcán - API Catálogo")
                        .version("1.0")
                        .description("Gestión de productos, categorías y consulta de ofertas"));
    }
}
