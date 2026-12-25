package com.catara.backend.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SpringDocConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .components(new Components()
                        .addSecuritySchemes("bearer",
                                new SecurityScheme()
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")))
                .info(new Info()
                        .title("Catara API")
                        .version("0.1.0")
                        .description("""
                                REST API para Catara, un marketplace multivendedor.

                                Permite gestionar usuarios, tiendas, productos,
                                categorías, carritos de compra y pedidos.

                                La API contempla diferentes roles y permisos:
                                USER, STORE y ADMIN.

                                La autenticación y autorización se realizan
                                mediante Spring Security y JWT.
                                """));
    }
}
